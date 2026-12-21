<!-- 셸 밖(/1208 핸드오프 뷰어)에서 화면 하나를 서비스와 같은 틀로 감싼다:
     공통 헤더(ServiceHeader) · 화면 본문(슬롯) · 공통 푸터(ServiceFooter).
     /service는 셸이 같은 컴포넌트를 화면 안에 붙인다(pages/service.vue ensureCommonHeader).
     헤더·푸터는 서비스와 같은 CSS(service-shell.css)를 받도록 .service > .service-stage > .screen 껍데기 안에 두고,
     화면 본문은 그 밖에 둬서 셸 전용 화면 보정 CSS가 본문에 닿지 않게 한다. -->
<script setup lang="ts">
import { ref } from 'vue'
import ServiceHeader from './ServiceHeader.vue'
import ServiceFooter from './ServiceFooter.vue'
import { staticShellCtx } from './static-ctx'

const props = withDefaults(defineProps<{ device?: 'pc' | 'ta' | 'mo', screen: number, footer?: boolean }>(), { device: 'pc', footer: true })
const ctx = staticShellCtx(props.device)
const menuHost = ref<HTMLElement | null>(null)
// 랜딩(1)·가입(2)은 로그인 전 헤더. Flex(41)·Blocking(42) 무대 화면에는 푸터가 없다.
const loggedOut = props.screen <= 2
const showFooter = props.footer && props.screen !== 41 && props.screen !== 42
</script>

<template>
  <div class="shell-frame">
    <div class="service shell-frame-part">
      <div :class="['service-stage', `device-${device}`, 'lang-ko']">
        <div class="screen shell-frame-host">
          <ServiceHeader v-if="menuHost" :ctx="ctx" :screen-el="menuHost" :logged-out="loggedOut" />
          <!-- 햄버거 메뉴가 붙는 자리 (서비스에서는 화면 끝). 헤더가 첫 자식이어야 셸 CSS가 같게 걸린다. -->
          <div ref="menuHost" class="shell-frame-menu" />
        </div>
      </div>
    </div>
    <slot />
    <div v-if="showFooter" class="service shell-frame-part">
      <div :class="['service-stage', `device-${device}`, 'lang-ko']">
        <div class="screen shell-frame-host">
          <ServiceFooter :device="device" :t="ctx.t" />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* .service·.service-stage는 셸에서 전체 화면 높이를 잡는다. 틀 조각에서는 내용 높이만 쓴다. */
.shell-frame-part.service { height: auto; overflow: visible; }
.shell-frame-part .service-stage { height: auto; display: block; }
/* 서비스와 같은 헤더·푸터 규칙(.service .screen …)을 받도록 .screen을 붙이되, 화면 크기·스크롤은 풀어 둔다. */
.shell-frame-part .screen.shell-frame-host { position: relative; height: auto; overflow: visible; max-width: none; }
.shell-frame-part .screen.shell-frame-host::after { content: none; }
/* 햄버거 메뉴: 서비스에서는 화면 높이 기준, 틀 조각에서는 헤더 높이뿐이라 창 높이 기준으로 */
.shell-frame-part .service-mo-menu { max-height: 70vh; }
</style>
