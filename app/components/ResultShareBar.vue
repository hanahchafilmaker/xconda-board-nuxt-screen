<!-- 결과 아래 저장·공유 줄. 화면이 직접 그린다(전에는 셸 uiuxActionBar가 끼워 넣음, 2026-12-21 이동).
     버튼 동작은 셸이 data-uiux로 받아 같은 안내 창(저장 위치·공유)을 연다. -->
<template>
  <div class="service-uiux-bar-actions is-result">
    <XTextButton type="button" data-uiux="result-save">저장 위치·공유 상태</XTextButton>
    <XTextButton type="button" data-uiux="share">공유하기</XTextButton>
  </div>
</template>
