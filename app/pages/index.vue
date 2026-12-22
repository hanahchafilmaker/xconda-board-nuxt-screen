<script setup>
// 첫 화면 = 실제 서비스처럼 바로 쓰는 화면(/service). 화면 모음판은 /1208 주소로만 연다.
navigateTo('/service', { redirectCode: 302 })
</script>

<template>
  <main>
    <p><a href="/service">Xconda로 이동합니다…</a></p>
  </main>
</template>
