<script setup lang="ts">
// import 없이 씁니다 — Nuxt auto-import가 Button, Card, Input, Dialog을
// app/components/ui/ 에서 자동으로 가져옵니다 (shadcn-nuxt 모듈 설정).
const name = ref('')
const open = ref(false)
</script>

<template>
  <main class="ui-kit">
    <h1>shadcn-vue UI 키트</h1>
    <p>Button · Card · Input · Dialog 동작 확인용 페이지입니다.</p>

    <section>
      <h2>Button</h2>
      <div class="row">
        <Button>기본</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
    </section>

    <section>
      <h2>Input</h2>
      <Input v-model="name" placeholder="이름을 입력하세요" />
      <p>입력값: {{ name || '(없음)' }}</p>
    </section>

    <section>
      <h2>Card</h2>
      <Card>
        <CardHeader>
          <CardTitle>카드 제목</CardTitle>
          <CardDescription>카드 설명 문구입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>카드 본문입니다. 입력값: {{ name || '(없음)' }}</p>
        </CardContent>
        <CardFooter>
          <Button size="sm">확인</Button>
        </CardFooter>
      </Card>
    </section>

    <section>
      <h2>Dialog</h2>
      <Dialog v-model:open="open">
        <DialogTrigger as-child>
          <Button variant="outline">다이얼로그 열기</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>다이얼로그 제목</DialogTitle>
            <DialogDescription>다이얼로그 설명입니다.</DialogDescription>
          </DialogHeader>
          <p>입력값: {{ name || '(없음)' }}</p>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">닫기</Button>
            </DialogClose>
            <Button @click="open = false">저장</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  </main>
</template>

<style scoped>
.ui-kit {
  max-width: 720px;
  margin: 0 auto;
  padding: 48px 20px;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}

.ui-kit section {
  margin-top: 32px;
}

.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
