<!-- 공통 버튼 부품 — XIconButton. 일반 XButton 모양이 맞지 않는 컨트롤을 묶는다
     (XIconButton=아이콘만, XMenuItem=메뉴·탭·목록 줄, XHitArea=이미지 위 클릭 영역, XTextButton=글자 링크).
     모양은 화면이 클래스로 정하고, 포커스 링·커서·비활성 표시는 여기서 같게 맞춘다. -->
<script setup lang="ts">
withDefaults(defineProps<{ type?: 'button' | 'submit' | 'reset' }>(), { type: 'button' })
</script>

<template>
  <button :type="type" class="x-press x-press--icon"><slot /></button>
</template>
