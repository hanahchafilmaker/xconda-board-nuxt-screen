#!/usr/bin/env bash
# 화면 파일이 버튼 높이를 직접 덮어쓰는지 찾는다. 읽기 전용(파일을 고치지 않음).
# 사용: bash scripts/check-button-height.sh app/pages app/components
# 걸리는 예: <XButton class="h-[34px]">  /  <Button class="h-9 px-2">
DIRS="${@:-app}"
grep -rnE '<(XButton|Button|UButton)[^>]*class="[^"]*\b(h|min-h|max-h)-(\[[0-9.]+(px|rem)\]|[0-9.]+)' $DIRS --include=*.vue && {
  echo; echo "위 줄들은 버튼 높이를 직접 지정했습니다. size=\"xs|sm|md|lg\"로 바꾸세요."; exit 1; }
echo "OK: 버튼 높이 덮어쓰기 없음"
