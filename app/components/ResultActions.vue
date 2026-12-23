<!-- 결과 액션 (Cha 2026-12-17): 결과가 있을 때만 프로젝트로 보내기(강조)·커뮤니티에 올리기.
     클릭은 셸이 data-uiux로 받아 같은 패널을 연다 (pages/service.vue onServiceClick). -->
<template>
  <div class="service-result-actions" aria-label="결과 액션">
    <XTextButton type="button" class="service-result-next-btn is-primary" data-uiux="project">프로젝트로 보내기</XTextButton>
    <XTextButton type="button" class="service-result-next-btn" data-uiux="share">커뮤니티에 올리기</XTextButton>
  </div>
</template>
