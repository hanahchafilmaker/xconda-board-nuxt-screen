<!-- Turn 3D 캡처 (2026-12-31 Cha "서비스 UI 턴에 이거 넣자")
     Turn 원본 6면 -> 브라우저 Metric3D 깊이(Transformers.js, fp32)
     -> 경계 보정(기준면 pz 고정) -> WebGL2 스플랫 뷰어 -> 캡처 PNG가 최종 산출물.
     모델(약 143MB)은 "3D 만들기"를 눌렀을 때만 내려받는다. -->
<script setup>
import { Camera, Download, FileJson, Move, RotateCcw, Upload } from '@lucide/vue'

const ORDER = ['pz', 'px', 'nx', 'nz', 'py', 'ny']
const NAMES = { pz: '앞', px: '오른쪽', nx: '왼쪽', nz: '뒤', py: '위', ny: '아래' }
const SAMPLES = [
  { id: 'spaceship', label: '샘플 · 우주선' },
  { id: 'outdoor', label: '샘플 · 야외 광장' },
]

const source = ref('spaceship') // spaceship | outdoor | upload
const faceUrls = ref({})
const status = ref('6면을 고르고 3D 만들기를 누르세요. 첫 실행만 모델 약 143MB를 내려받아요.')
const busy = ref(false)
const ready = ref(false)
const planeFix = ref(true)
const canvasRef = ref(null)
const fileRef = ref(null)
const roomFileRef = ref(null)
const warnings = ref([])
const meta = ref(null)
const roomPlan = ref(null)
let baseSplats = null

function sampleUrls(id) {
  const urls = {}
  for (const f of ORDER) urls[f] = `/turn3d-samples/${id}/${f}.jpg`
  return urls
}
faceUrls.value = sampleUrls('spaceship')

function pickSample(id) {
  source.value = id
  faceUrls.value = sampleUrls(id)
  warnings.value = []
  ready.value = false
  status.value = '샘플 6면을 불러왔어요. 3D 만들기를 누르세요.'
}
async function validateFaces(urls) {
  const warns = []
  for (const f of ORDER) {
    const img = new Image()
    await new Promise((res) => { img.onload = res; img.onerror = res; img.src = urls[f] })
    if (!img.naturalWidth) { warns.push(`${NAMES[f]} 면을 읽지 못했어요`); continue }
    if (img.naturalWidth !== img.naturalHeight) warns.push(`${NAMES[f]} 면이 정사각이 아니에요 (${img.naturalWidth}×${img.naturalHeight})`)
    if (Math.min(img.naturalWidth, img.naturalHeight) < 512) warns.push(`${NAMES[f]} 면이 512px보다 작아요 (${img.naturalWidth}×${img.naturalHeight})`)
  }
  warnings.value = warns
}
function onFiles(e) {
  const files = [...e.target.files]
  if (!files.length) return
  const urls = {}
  for (const file of files) {
    const face = ORDER.find(f => new RegExp(`(^|[^a-z])${f}([^a-z]|$)`, 'i').test(file.name))
    if (face && !urls[face]) urls[face] = URL.createObjectURL(file)
  }
  const missing = ORDER.filter(f => !urls[f])
  if (missing.length) {
    status.value = `면 이름(pz·px·nx·nz·py·ny)이 든 파일 6장이 필요해요. 빠진 면: ${missing.map(f => NAMES[f]).join(', ')}`
    return
  }
  source.value = 'upload'
  faceUrls.value = urls
  validateFaces(urls)
  ready.value = false
  status.value = '올린 6면을 불러왔어요. 3D 만들기를 누르세요.'
}

// ---- 깊이 파이프라인 (Metric3D 테스트 페이지 로직 재사용) ----
function faceRay(face, u, v) {
  switch (face) {
    case 'px': return [1, -v, -u]
    case 'nx': return [-1, -v, u]
    case 'py': return [u, 1, v]
    case 'ny': return [u, -1, -v]
    case 'pz': return [u, -v, 1]
    case 'nz': return [-u, -v, -1]
  }
}
function directionUv(x, y, z) {
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z)
  if (ax >= ay && ax >= az) return x > 0 ? ['px', -z / x, -y / x] : ['nx', -z / x, y / x]
  if (ay >= ax && ay >= az) return y > 0 ? ['py', x / y, z / y] : ['ny', -x / y, z / y]
  return z > 0 ? ['pz', x / z, -y / z] : ['nz', x / z, y / z]
}
function sampleDepth(dep, u, v) {
  const { data, h, w } = dep
  const fx = Math.min(Math.max((u + 1) * 0.5 * w - 0.5, 0), w - 1)
  const fy = Math.min(Math.max((v + 1) * 0.5 * h - 0.5, 0), h - 1)
  const x0 = Math.floor(fx), y0 = Math.floor(fy)
  const x1 = Math.min(x0 + 1, w - 1), y1 = Math.min(y0 + 1, h - 1)
  const wx = fx - x0, wy = fy - y0
  return (data[y0 * w + x0] * (1 - wx) + data[y0 * w + x1] * wx) * (1 - wy)
    + (data[y1 * w + x0] * (1 - wx) + data[y1 * w + x1] * wx) * wy
}
function solveCorrection(depths) {
  // 기준면 pz 하드 고정(a=1,b=0), 나머지는 항등 쪽 정규화 1.0 (공간 축소 붕괴 방지)
  const free = ORDER.filter(f => f !== 'pz'), idx = {}
  free.forEach((f, i) => { idx[f] = i })
  const n = 2 * free.length
  const A = Array.from({ length: n }, () => new Float64Array(n)), b = new Float64Array(n)
  const addRow = (row, rhs) => {
    for (let i = 0; i < n; i++) { b[i] += row[i] * rhs; for (let j = 0; j < n; j++) A[i][j] += row[i] * row[j] }
  }
  const pairs = []
  for (const face of ORDER) {
    for (const edge of ['u-1', 'u+1', 'v-1', 'v+1']) {
      for (let i = 0; i < 64; i++) {
        const t = -0.98 + 1.96 * i / 63
        let u, v
        if (edge === 'u-1') { u = -1; v = t } else if (edge === 'u+1') { u = 1; v = t }
        else if (edge === 'v-1') { u = t; v = -1 } else { u = t; v = 1 }
        const ray = faceRay(face, u, v)
        const beyond = faceRay(face, Math.abs(u) === 1 ? u * 1.001 : u, Math.abs(v) === 1 ? v * 1.001 : v)
        const [other] = directionUv(...beyond)
        if (other === face) continue
        const [, ou, ov] = directionUv(...ray)
        pairs.push([face, sampleDepth(depths[face], u, v), other, sampleDepth(depths[other], ou, ov)])
      }
    }
  }
  for (const [fa, da, fb, db] of pairs) {
    const row = new Float64Array(n); let rhs = 0
    for (const [face, dep, sign] of [[fa, da, 1], [fb, db, -1]]) {
      if (face === 'pz') rhs -= sign * dep
      else { row[2 * idx[face]] += sign * dep; row[2 * idx[face] + 1] += sign }
    }
    addRow(row, rhs)
  }
  for (const f of free) {
    for (const [k, target] of [[0, 1], [1, 0]]) {
      const row = new Float64Array(n); row[2 * idx[f] + k] = 1.0; addRow(row, target)
    }
  }
  const M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const f = M[r][c] / M[c][c]
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
    }
  }
  const scale = { pz: 1 }, shift = { pz: 0 }
  free.forEach((f, i) => { scale[f] = M[2 * i][n] / M[2 * i][2 * i]; shift[f] = M[2 * i + 1][n] / M[2 * i + 1][2 * i + 1] })
  const rmse = arr => Math.sqrt(arr.reduce((s, x) => s + x * x, 0) / arr.length)
  const before = rmse(pairs.map(([fa, da, fb, db]) => da - db))
  const after = rmse(pairs.map(([fa, da, fb, db]) => (scale[fa] * da + shift[fa]) - (scale[fb] * db + shift[fb])))
  return { scale, shift, before, after }
}
// 옆면 깊이 색 가이드 스무딩(가벼운 근사): 색이 비슷한 이웃만 평균해 등고선 계단을 줄인다
function guidedSmooth(img, dep) {
  const { data, h, w } = dep
  const out = new Float32Array(data)
  const r = 2
  for (let y = r; y < h - r; y += 1) {
    for (let x = r; x < w - r; x += 1) {
      const o = (y * w + x)
      const cr = img[o * 4], cg = img[o * 4 + 1], cb = img[o * 4 + 2]
      let num = 0, den = 0
      for (let dy = -r; dy <= r; dy += 2) {
        for (let dx = -r; dx <= r; dx += 2) {
          const q = (y + dy) * w + (x + dx)
          const dc = (img[q * 4] - cr) ** 2 + (img[q * 4 + 1] - cg) ** 2 + (img[q * 4 + 2] - cb) ** 2
          const dd = (data[q] - data[o]) ** 2
          const weight = Math.exp(-dc / 1800) * Math.exp(-dd / 0.02)
          num += weight * data[q]; den += weight
        }
      }
      out[o] = num / Math.max(den, 1e-9)
    }
  }
  return { data: out, h, w }
}
async function loadFaceImage(url) {
  const img = new Image()
  img.crossOrigin = 'anonymous'
  await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = url })
  const cv = document.createElement('canvas')
  cv.width = 512; cv.height = 512
  cv.getContext('2d').drawImage(img, 0, 0, 512, 512)
  return cv
}

// ---- 스플랫 빌드 (표면 방향 비등방) ----
function buildSplats(colors, depths, corr) {
  const pos = [], col = [], scl = [], rot = []
  for (const face of ORDER) {
    const dep = depths[face]
    const stride = dep.w >= 1024 ? 4 : 3
    const gw = Math.floor(dep.w / stride), gh = Math.floor(dep.h / stride)
    const pts = new Float32Array(gw * gh * 3)
    const deps = new Float32Array(gw * gh)
    for (let gy = 0; gy < gh; gy++) {
      for (let gx = 0; gx < gw; gx++) {
        const u = ((gx * stride + 0.5) / dep.w) * 2 - 1
        const v = ((gy * stride + 0.5) / dep.h) * 2 - 1
        const d = corr.scale[face] * dep.data[(gy * stride) * dep.w + gx * stride] + corr.shift[face]
        const ray = faceRay(face, u, v)
        const o = (gy * gw + gx)
        deps[o] = d
        pts[o * 3] = ray[0] * d; pts[o * 3 + 1] = ray[1] * d; pts[o * 3 + 2] = ray[2] * d
      }
    }
    const img = colors[face]
    for (let gy = 0; gy < gh; gy++) {
      for (let gx = 0; gx < gw; gx++) {
        const o = gy * gw + gx, d = deps[o]
        if (!Number.isFinite(d) || d <= 0.05) continue
        const px = pts[o * 3], py = pts[o * 3 + 1], pz = pts[o * 3 + 2]
        const ox = gy * gw + Math.min(gx + 1, gw - 1), oy = Math.min(gy + 1, gh - 1) * gw + gx
        let tx = pts[ox * 3] - px, ty = pts[ox * 3 + 1] - py, tz = pts[ox * 3 + 2] - pz
        let ux = pts[oy * 3] - px, uy = pts[oy * 3 + 1] - py, uz = pts[oy * 3 + 2] - pz
        let nx = ty * uz - tz * uy, ny = tz * ux - tx * uz, nz = tx * uy - ty * ux
        let nl = Math.hypot(nx, ny, nz) || 1
        nx /= nl; ny /= nl; nz /= nl
        if (nx * px + ny * py + nz * pz > 0) { nx = -nx; ny = -ny; nz = -nz }
        const dot = tx * nx + ty * ny + tz * nz
        tx -= dot * nx; ty -= dot * ny; tz -= dot * nz
        const tl = Math.hypot(tx, ty, tz) || 1
        tx /= tl; ty /= tl; tz /= tl
        const yx = ny * tz - nz * ty, yy = nz * tx - nx * tz, yz = nx * ty - ny * tx
        // 회전 행렬 열 = (접선x, 접선y, 법선) -> 쿼터니언 wxyz
        const tr = tx + yy + nz
        let qw = Math.sqrt(Math.max(1 + tr, 1e-9)) / 2
        let qx = (yz - ny) / (4 * Math.max(qw, 1e-9))
        let qy = (nx - tz) / (4 * Math.max(qw, 1e-9))
        let qz = (ty - yx) / (4 * Math.max(qw, 1e-9))
        const ql = Math.hypot(qw, qx, qy, qz) || 1
        qw /= ql; qx /= ql; qy /= ql; qz /= ql
        const spacing = d * (2 * stride / dep.w)
        const sTan = Math.min(Math.max(spacing * 0.85, 0.003), 0.09)
        const sNor = Math.min(Math.max(spacing * 0.18, 0.001), 0.015)
        const cx = Math.min(511, Math.floor(gx * stride / dep.w * 512))
        const cy = Math.min(511, Math.floor(gy * stride / dep.h * 512))
        const co = (cy * 512 + cx) * 4
        pos.push(px, py, pz, 0.9)
        col.push(img[co] / 255, img[co + 1] / 255, img[co + 2] / 255, 1)
        scl.push(sTan, sTan, sNor, 0)
        rot.push(qw, qx, qy, qz)
      }
    }
  }
  return {
    n: pos.length / 4,
    posOp: new Float32Array(pos), col: new Float32Array(col),
    scale: new Float32Array(scl), rot: new Float32Array(rot),
  }
}

// ---- WebGL2 스플랫 뷰어 (프로토타입 viewer.html과 같은 EWA 수식) ----
const SPLAT_VS = `#version 300 es
precision highp float;
layout(location=0) in float splatIndex;
uniform sampler2D texPos, texScale, texRot, texCol;
uniform mat3 viewRot; uniform vec3 camPos;
uniform vec2 viewport; uniform float focal; uniform float sizeMul;
out vec3 vColor; out float vOpacity; out vec3 vConic; out vec2 vOffset;
void main(){
  ivec2 tc = ivec2(int(splatIndex) % 2048, int(splatIndex) / 2048);
  vec4 posOp = texelFetch(texPos, tc, 0);
  vec3 scale = texelFetch(texScale, tc, 0).xyz * sizeMul;
  vec4 rot = texelFetch(texRot, tc, 0);
  vColor = texelFetch(texCol, tc, 0).rgb;
  vOpacity = posOp.w;
  vec3 pc = viewRot * (posOp.xyz - camPos);
  if (pc.z < 0.05) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
                     vOpacity = 0.0; vConic = vec3(1.0); vOffset = vec2(0.0); return; }
  float w = rot.x, x = rot.y, y = rot.z, z = rot.w;
  mat3 R = mat3(
    1.0-2.0*(y*y+z*z), 2.0*(x*y+w*z),     2.0*(x*z-w*y),
    2.0*(x*y-w*z),     1.0-2.0*(x*x+z*z), 2.0*(y*z+w*x),
    2.0*(x*z+w*y),     2.0*(y*z-w*x),     1.0-2.0*(x*x+y*y));
  mat3 M = mat3(R[0]*scale.x, R[1]*scale.y, R[2]*scale.z);
  mat3 sigma = M * transpose(M);
  float f = focal, iz = 1.0 / pc.z;
  mat3x2 J = mat3x2(vec2(f*iz, 0.0), vec2(0.0, -f*iz),
                    vec2(-f*pc.x*iz*iz, f*pc.y*iz*iz));
  mat3x2 JW = J * viewRot;
  mat2 cov = JW * sigma * transpose(JW);
  cov[0][0] += 0.3; cov[1][1] += 0.3;
  float det = cov[0][0]*cov[1][1] - cov[0][1]*cov[0][1];
  vConic = vec3(cov[1][1], -cov[0][1], cov[0][0]) / det;
  float mid = 0.5 * (cov[0][0] + cov[1][1]);
  float lambda = mid + sqrt(max(mid*mid - det, 0.0));
  float radius = min(ceil(3.0 * sqrt(lambda)), 64.0);
  vec2 corner = vec2(float((gl_VertexID & 1) * 2 - 1),
                     float((gl_VertexID >> 1) * 2 - 1));
  vOffset = corner * radius;
  vec2 centre = vec2(viewport.x*0.5 + f*pc.x*iz,
                     viewport.y*0.5 - f*pc.y*iz);
  vec2 px = centre + vOffset;
  gl_Position = vec4(px.x/viewport.x*2.0-1.0, 1.0-px.y/viewport.y*2.0, 0.0, 1.0);
}`
const SPLAT_FS = `#version 300 es
precision highp float;
in vec3 vColor; in float vOpacity; in vec3 vConic; in vec2 vOffset;
out vec4 outColor;
void main(){
  float power = -0.5 * (vConic.x*vOffset.x*vOffset.x
                        + 2.0*vConic.y*vOffset.x*vOffset.y
                        + vConic.z*vOffset.y*vOffset.y);
  if (power > 0.0) discard;
  float alpha = min(0.99, vOpacity * exp(power));
  if (alpha < 1.0/255.0) discard;
  outColor = vec4(vColor * alpha, alpha);
}`

let gl = null, prog = null, vao = null, indexBuf = null, textures = []
let splats = null
let yaw = 0, pitch = 0
const cam = [0, 0, 0]
const FOV = 70

function initGL() {
  const canvas = canvasRef.value
  gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false })
  if (!gl) throw new Error('이 브라우저는 WebGL2를 지원하지 않아요')
  const compile = (type, src) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  prog = gl.createProgram()
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, SPLAT_VS))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, SPLAT_FS))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
  indexBuf = gl.createBuffer()
}
function makeTex(data, n) {
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  const h = Math.ceil(n / 2048)
  const padded = new Float32Array(2048 * h * 4)
  padded.set(data.subarray(0, n * 4))
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 2048, h, 0, gl.RGBA, gl.FLOAT, padded)
  return tex
}
function uploadSplats(data) {
  splats = data
  textures.forEach(t => gl.deleteTexture(t))
  textures = [makeTex(data.posOp, data.n), makeTex(data.scale, data.n), makeTex(data.rot, data.n), makeTex(data.col, data.n)]
  vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, indexBuf)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 0, 0)
  gl.vertexAttribDivisor(0, 1)
  sortAndDraw()
}
function viewRot() {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
  // 열 우선 mat3: 행 = [cy,0,-sy] / [sy*sp,cp,cy*sp] / [sy*cp,-sp,cy*cp]
  return new Float32Array([cy, sy * sp, sy * cp, 0, cp, -sp, -sy, cy * sp, cy * cp])
}
let sortQueued = false
function sortAndDraw() {
  if (!splats || sortQueued) { draw(); return }
  sortQueued = true
  requestAnimationFrame(() => {
    sortQueued = false
    const cp = Math.cos(pitch)
    const fwd = [Math.sin(yaw) * cp, Math.sin(pitch), Math.cos(yaw) * cp]
    const idx = new Uint32Array(splats.n)
    const keys = new Float32Array(splats.n)
    for (let i = 0; i < splats.n; i++) {
      idx[i] = i
      keys[i] = (splats.posOp[i * 4] - cam[0]) * fwd[0]
        + (splats.posOp[i * 4 + 1] - cam[1]) * fwd[1]
        + (splats.posOp[i * 4 + 2] - cam[2]) * fwd[2]
    }
    const order = [...idx].sort((a, b) => keys[b] - keys[a])
    gl.bindBuffer(gl.ARRAY_BUFFER, indexBuf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(order), gl.DYNAMIC_DRAW)
    draw()
  })
}
function draw() {
  if (!gl || !splats) return
  const canvas = canvasRef.value
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr)
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  gl.viewport(0, 0, w, h)
  gl.clearColor(0.08, 0.08, 0.11, 1)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.disable(gl.DEPTH_TEST)
  gl.useProgram(prog)
  gl.bindVertexArray(vao)
  const names = ['texPos', 'texScale', 'texRot', 'texCol']
  textures.forEach((tex, i) => {
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.uniform1i(gl.getUniformLocation(prog, names[i]), i)
  })
  gl.uniformMatrix3fv(gl.getUniformLocation(prog, 'viewRot'), false, viewRot())
  gl.uniform3f(gl.getUniformLocation(prog, 'camPos'), cam[0], cam[1], cam[2])
  gl.uniform2f(gl.getUniformLocation(prog, 'viewport'), w, h)
  gl.uniform1f(gl.getUniformLocation(prog, 'focal'), (h / 2) / Math.tan(FOV * Math.PI / 360))
  gl.uniform1f(gl.getUniformLocation(prog, 'sizeMul'), 1.0)
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, splats.n)
}

// 드래그 회전
let drag = null
function onPointerDown(e) {
  if (!ready.value) return
  drag = { x: e.clientX, y: e.clientY }
  e.currentTarget.setPointerCapture(e.pointerId)
}
function onPointerMove(e) {
  if (!drag) return
  yaw -= (e.clientX - drag.x) * 0.005
  pitch = Math.max(-1.2, Math.min(1.2, pitch - (e.clientY - drag.y) * 0.005))
  drag = { x: e.clientX, y: e.clientY }
  sortAndDraw()
}
function onPointerUp() { drag = null }
function moveCam(dx, dz) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw)
  cam[0] = Math.max(-0.3, Math.min(0.3, cam[0] + dx * cy + dz * sy))
  cam[2] = Math.max(-0.3, Math.min(0.3, cam[2] - dx * sy + dz * cy))
  sortAndDraw()
}
function resetView() {
  yaw = 0; pitch = 0; cam[0] = cam[1] = cam[2] = 0
  sortAndDraw()
}
function capture() {
  draw()
  const a = document.createElement('a')
  a.href = canvasRef.value.toDataURL('image/png')
  a.download = `turn-3d-capture-${Date.now()}.png`
  a.click()
  status.value = '캡처 PNG를 저장했어요. 이 이미지가 최종 산출물이에요.'
}


// ---- 프로토타입 기능 이식: PLY·메타데이터·roomPlan ----
function download(blob, name) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob); a.download = name; a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
function exportPly() {
  if (!splats) return
  const fields = ['x','y','z','nx','ny','nz','f_dc_0','f_dc_1','f_dc_2','opacity','scale_0','scale_1','scale_2','rot_0','rot_1','rot_2','rot_3']
  const header = `ply\nformat binary_little_endian 1.0\nelement vertex ${splats.n}\n`
    + fields.map(f => `property float ${f}\n`).join('') + 'end_header\n'
  const rec = new Float32Array(splats.n * 17)
  const shC0 = 0.28209479177387814
  for (let i = 0; i < splats.n; i++) {
    const o = i * 17
    rec[o] = splats.posOp[i*4]; rec[o+1] = splats.posOp[i*4+1]; rec[o+2] = splats.posOp[i*4+2]
    for (let c = 0; c < 3; c++) rec[o+6+c] = (splats.col[i*4+c] - 0.5) / shC0
    rec[o+9] = 2.2
    for (let c = 0; c < 3; c++) rec[o+10+c] = Math.log(Math.max(splats.scale[i*4+c], 1e-4))
    rec[o+13] = splats.rot[i*4]; rec[o+14] = splats.rot[i*4+1]
    rec[o+15] = splats.rot[i*4+2]; rec[o+16] = splats.rot[i*4+3]
  }
  download(new Blob([header, rec.buffer], { type: 'application/octet-stream' }), `turn-3d-${Date.now()}.ply`)
  status.value = 'PLY를 저장했어요.'
}
function exportMeta() {
  if (!meta.value) return
  download(new Blob([JSON.stringify(meta.value, null, 2)], { type: 'application/json' }), `turn-3d-meta-${Date.now()}.json`)
  status.value = '메타데이터 JSON을 저장했어요.'
}
function mergeSplats(a, b) {
  const cat = (x, y) => { const o = new Float32Array(x.length + y.length); o.set(x); o.set(y, x.length); return o }
  return { n: a.n + b.n, posOp: cat(a.posOp, b.posOp), col: cat(a.col, b.col), scale: cat(a.scale, b.scale), rot: cat(a.rot, b.rot) }
}
function roomPlanSplats(plan, imgCanvas) {
  const W = plan.width_m || plan.width || 4, D = plan.depth_m || plan.depth || 3
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = Math.max(64, Math.round(512 * D / W))
  const ctx = cv.getContext('2d')
  ctx.fillStyle = '#e8e4da'; ctx.fillRect(0, 0, cv.width, cv.height)
  if (imgCanvas) ctx.drawImage(imgCanvas, 0, 0, cv.width, cv.height)
  // 프로토타입 roomplan.py와 같은 스키마: elements {type, name, x, z, w, d, color}
  // x/z는 방 중심 기준 m(+X 오른쪽, +Z 앞쪽), w/d는 가로·세로 크기 m
  const colors = { wall: '#333333', door: '#c98a2d', window: '#4a90c2', furniture: '#8a7f6a', label: '#666666' }
  for (const el of plan.elements || []) {
    ctx.fillStyle = el.color || colors[el.type] || '#666666'
    const w = el.w || 0.1, d = el.d || 0.1
    const x = ((el.x || 0) + W / 2 - w / 2) / W * cv.width
    const y = ((el.z || 0) + D / 2 - d / 2) / D * cv.height
    ctx.fillRect(x, y, Math.max(2, w / W * cv.width), Math.max(2, d / D * cv.height))
  }
  const px = ctx.getImageData(0, 0, cv.width, cv.height).data
  const step = 4, pos = [], col = [], scl = [], rot = []
  const spacing = W / cv.width * step
  for (let gy = 0; gy < cv.height; gy += step) for (let gx = 0; gx < cv.width; gx += step) {
    const o = (gy * cv.width + gx) * 4
    pos.push((gx / cv.width - 0.5) * W, -1.49, (gy / cv.height - 0.5) * D, 0.95)
    col.push(px[o]/255, px[o+1]/255, px[o+2]/255, 1)
    scl.push(spacing * 0.6, spacing * 0.6, 0.005, 0)
    rot.push(0.7071, 0.7071, 0, 0)
  }
  return { n: pos.length / 4, posOp: new Float32Array(pos), col: new Float32Array(col), scale: new Float32Array(scl), rot: new Float32Array(rot) }
}
async function onRoomPlan(e) {
  const file = e.target.files[0]
  if (!file) return
  try {
    let plan = { width_m: 4, depth_m: 3, elements: [] }, imgCanvas = null
    if (file.type.includes('json') || file.name.endsWith('.json')) {
      plan = JSON.parse(await file.text())
    } else {
      const img = new Image()
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = URL.createObjectURL(file) })
      imgCanvas = img
      plan = { width_m: 4, depth_m: 3 * img.naturalHeight / Math.max(img.naturalWidth, 1), elements: [], image: file.name }
    }
    roomPlan.value = plan
    if (baseSplats && ready.value) {
      uploadSplats(mergeSplats(baseSplats, roomPlanSplats(plan, imgCanvas)))
      if (meta.value) meta.value = { ...meta.value, roomPlan: plan }
      status.value = '평면도를 바닥에 붙였어요.'
    } else {
      status.value = '평면도를 불러왔어요. 3D 만들기를 누르면 바닥에 붙어요.'
      pendingRoom = { plan, imgCanvas }
    }
  } catch (err) { status.value = `평면도 오류: ${err?.message || err}` }
}
let pendingRoom = null

let estimator = null
async function run() {
  if (busy.value) return
  busy.value = true
  ready.value = false
  try {
    if (!gl) initGL()
    if (!estimator) {
      status.value = '깊이 모델 불러오는 중…'
      const { pipeline } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1')
      const hasGPU = !!navigator.gpu && !!(await navigator.gpu.requestAdapter().catch(() => null))
      const device = hasGPU ? 'webgpu' : 'wasm'
      estimator = await pipeline('depth-estimation', 'onnx-community/metric3d-vit-small', {
        device, dtype: 'fp32', // fp16 ONNX는 pipeline 입력(float)과 타입이 안 맞아 OrtRun 오류
        progress_callback: (p) => {
          if (p.status === 'progress' && p.file?.endsWith('.onnx')) {
            status.value = `모델 다운로드 ${Math.round(p.progress || 0)}% (첫 실행만, 약 143MB)`
          }
        },
      })
      status.value = `모델 준비 완료 (${device === 'webgpu' ? 'WebGPU' : 'WASM'})`
    }
    const colors = {}, depths = {}
    for (const face of ORDER) {
      status.value = `${NAMES[face]} 면 깊이 만드는 중…`
      const cv = await loadFaceImage(faceUrls.value[face])
      colors[face] = cv.getContext('2d').getImageData(0, 0, 512, 512).data
      const out = await estimator(cv.toDataURL('image/jpeg', 0.92))
      const t = out.predicted_depth
      const h = t.dims[t.dims.length - 2], w = t.dims[t.dims.length - 1]
      depths[face] = { data: Float32Array.from(t.data), h, w }
    }
    if (planeFix.value) {
      // 천장 1.3m · 바닥 1.5m 평면 대체 (축 깊이 상수)
      for (const [face, clearance] of [['py', 1.3], ['ny', 1.5]]) {
        depths[face] = { data: new Float32Array(depths[face].data.length).fill(clearance), h: depths[face].h, w: depths[face].w }
      }
    }
    status.value = '면 경계 맞추는 중…'
    await new Promise(r => setTimeout(r, 10))
    const corr = solveCorrection(depths)
    for (const face of ['pz', 'px', 'nx', 'nz']) {
      // 색 가이드 스무딩은 512 색상 해상도에 맞춰 깊이를 줄여 적용
      const dep = depths[face]
      const small = { data: new Float32Array(512 * 512), h: 512, w: 512 }
      for (let y = 0; y < 512; y++) {
        for (let x = 0; x < 512; x++) {
          small.data[y * 512 + x] = sampleDepth(dep, x / 255.5 - 1, y / 255.5 - 1)
        }
      }
      depths[face] = guidedSmooth(colors[face], small)
    }
    if (planeFix.value) {
      for (const [face, clearance] of [['py', 1.3], ['ny', 1.5]]) {
        depths[face] = { data: new Float32Array(512 * 512).fill(clearance), h: 512, w: 512 }
      }
    }
    status.value = '3D 공간 만드는 중…'
    await new Promise(r => setTimeout(r, 10))
    const data = buildSplats(colors, depths, corr)
    baseSplats = data
    const median = arr => { const a = [...arr].filter(Number.isFinite).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null }
    const medians = {}, bbox = { min: [1e9,1e9,1e9], max: [-1e9,-1e9,-1e9] }
    for (const f of ORDER) medians[f] = +(corr.scale[f] * median(depths[f].data) + corr.shift[f]).toFixed(3)
    for (let i = 0; i < data.n; i++) for (let c = 0; c < 3; c++) {
      const v = data.posOp[i*4+c]
      if (v < bbox.min[c]) bbox.min[c] = v
      if (v > bbox.max[c]) bbox.max[c] = v
    }
    let jumps = 0, total = 0
    for (const f of ['pz','px','nx','nz']) {
      const d = depths[f]
      for (let y = 0; y < d.h; y += 4) for (let x = 4; x < d.w; x += 4) {
        total++
        if (Math.abs(d.data[y*d.w+x] - d.data[y*d.w+x-4]) > 0.3) jumps++
      }
    }
    meta.value = {
      createdAt: new Date().toISOString(), source: source.value, model: 'Metric3D (browser)',
      faceMedianM: medians,
      correction: { scale: corr.scale, shift: corr.shift, rmseBeforeM: +corr.before.toFixed(3), rmseAfterM: +corr.after.toFixed(3) },
      spaceSizeM: bbox.max.map((v, c) => +(v - bbox.min[c]).toFixed(2)),
      splatCount: data.n, planeFix: planeFix.value,
      depthJumpRatio: +(jumps / Math.max(total, 1)).toFixed(4),
      roomPlan: roomPlan.value,
    }
    resetView()
    uploadSplats(pendingRoom ? mergeSplats(data, roomPlanSplats(pendingRoom.plan, pendingRoom.imgCanvas)) : data)
    ready.value = true
    status.value = `완료 · 경계 오차 ${corr.after.toFixed(2)}m · 끌어서 둘러보고, 구도를 잡아 캡처하세요.`
  } catch (e) {
    status.value = `오류: ${e?.message || e}`
  } finally {
    busy.value = false
  }
}
onBeforeUnmount(() => { textures.forEach(t => gl?.deleteTexture(t)) })
</script>

<template>
  <XCard class="gap-0 py-0 mt-4 overflow-hidden">
    <CardContent class="space-y-0 px-4 py-4 sm:px-5">
      <div class="flex flex-wrap items-center gap-2">
        <div class="min-w-0 flex-1">
          <p class="text-[14px] font-semibold">3D 캡처</p>
          <p class="mt-0.5 text-[12px] text-(--x-text-3)">6면으로 공간을 만들어 구도를 잡고, 캡처 이미지를 저장합니다.</p>
        </div>
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="6면 고르기">
          <XButton
            v-for="s in SAMPLES" :key="s.id" type="button" variant="outline"
            :aria-pressed="source === s.id"
            class="h-8 whitespace-nowrap px-3 text-[12px]"
            :class="source === s.id ? 'bg-(--x-elevated) font-semibold text-(--x-text)' : 'text-(--x-text-3)'"
            @click="pickSample(s.id)"
          >{{ s.label }}</XButton>
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-3 text-[12px] text-(--x-text)" @click="fileRef?.click()">
            <Upload :size="14" aria-hidden="true" class="shrink-0" />6면 올리기
          </XButton>
          <input ref="fileRef" type="file" accept="image/*" multiple class="hidden" @change="onFiles">
        </div>
      </div>

      <div class="mt-3 grid gap-1.5" style="grid-template-columns: repeat(6, minmax(0, 1fr))" aria-label="큐브맵 6면">
        <figure v-for="f in ORDER" :key="f" class="min-w-0">
          <img :src="faceUrls[f]" :alt="`${NAMES[f]} 면`" class="aspect-square w-full rounded-md border border-(--x-border) object-cover">
          <figcaption class="mt-1 text-center text-[11px] text-(--x-text-3)">{{ NAMES[f] }}</figcaption>
        </figure>
      </div>

      <div class="relative mt-3 overflow-hidden rounded-xl border border-(--x-border) bg-[#14141c]">
        <canvas
          ref="canvasRef"
          class="block aspect-video w-full touch-none"
          :class="ready ? 'cursor-grab active:cursor-grabbing' : ''"
          aria-label="3D 공간 뷰어. 끌어서 둘러보기"
          @pointerdown="onPointerDown" @pointermove="onPointerMove"
          @pointerup="onPointerUp" @pointercancel="onPointerUp"
        />
        <span v-if="!ready" class="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-[12px] text-white/70">
          3D 만들기를 누르면 여기에 공간이 열려요
        </span>
        <span v-else class="pointer-events-none absolute right-3 bottom-2.5 rounded bg-black/60 px-2 py-1 text-[12px] text-white">끌어서 둘러보기</span>
      </div>

      <ul v-if="warnings.length" class="mt-2 space-y-0.5 text-[12px] text-amber-600 dark:text-amber-400">
        <li v-for="w in warnings" :key="w">⚠ {{ w }}</li>
      </ul>
      <p v-if="meta" class="mt-2 text-[12px] leading-relaxed text-(--x-text-3)">
        경계 오차 {{ meta.correction.rmseBeforeM }}→{{ meta.correction.rmseAfterM }}m ·
        공간 {{ meta.spaceSizeM.join('×') }}m · 스플랫 {{ meta.splatCount.toLocaleString() }}개 ·
        깊이 급변 {{ (meta.depthJumpRatio * 100).toFixed(1) }}%
      </p>
      <p class="mt-2.5 min-h-[18px] text-[12px] leading-relaxed text-(--x-text-3)" role="status">{{ status }}</p>

      <div class="mt-2 flex flex-wrap items-center gap-2">
        <label class="flex items-center gap-1.5 text-[12px] text-(--x-text-3)">
          <input v-model="planeFix" type="checkbox" class="h-3.5 w-3.5 accent-(--x-brand)">
          천장·바닥 평면 맞추기
        </label>
        <div class="flex-1" />
        <div v-if="ready" class="flex items-center gap-1" role="group" aria-label="카메라 이동">
          <Move :size="14" aria-hidden="true" class="mr-0.5 shrink-0 text-(--x-text-3)" />
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="moveCam(-0.1, 0)">왼쪽</XButton>
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="moveCam(0.1, 0)">오른쪽</XButton>
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="moveCam(0, 0.1)">앞</XButton>
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="moveCam(0, -0.1)">뒤</XButton>
          <XButton type="button" variant="ghost" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text-3)" @click="resetView">
            <RotateCcw :size="14" aria-hidden="true" class="shrink-0" />처음으로
          </XButton>
        </div>
        <XButton v-if="!ready" type="button" class="h-10 whitespace-nowrap px-5 text-[12px] font-semibold" :disabled="busy" @click="run">
          {{ busy ? '만드는 중…' : '3D 만들기' }}
        </XButton>
        <XButton v-else type="button" class="h-10 whitespace-nowrap px-5 text-[12px] font-semibold" @click="capture">
          <Camera :size="15" aria-hidden="true" class="shrink-0" />이 구도 캡처
        </XButton>
      </div>
      <div class="mt-2 flex flex-wrap items-center gap-1.5">
        <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="roomFileRef?.click()">
          <Upload :size="14" aria-hidden="true" class="shrink-0" />평면도 붙이기
        </XButton>
        <input ref="roomFileRef" type="file" accept=".json,image/*" class="hidden" @change="onRoomPlan">
        <template v-if="ready">
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="exportPly">
            <Download :size="14" aria-hidden="true" class="shrink-0" />PLY 저장
          </XButton>
          <XButton type="button" variant="outline" class="h-8 whitespace-nowrap px-2.5 text-[12px] text-(--x-text)" @click="exportMeta">
            <FileJson :size="14" aria-hidden="true" class="shrink-0" />메타데이터
          </XButton>
        </template>
      </div>
      <p class="mt-2 text-[11px] leading-relaxed text-(--x-text-3)">
        깊이는 브라우저에서 만들어요(서버 전송 없음). 거리 스케일은 근사라 이동 느낌이 실제와 다를 수 있어요.
        정밀 변환은 프로토타입(DA3)에서 해요.
        <a href="https://github.com/hanahchafilmaker/turn-3d-prototype" target="_blank" rel="noopener" class="underline">프로토타입 레포</a> ·
        <a href="https://github.com/hanahchafilmaker/turn-3d-prototype/blob/main/patches/turn-face-download.patch" target="_blank" rel="noopener" class="underline">원본 면 다운로드 패치</a>
      </p>
    </CardContent>
  </XCard>
</template>
