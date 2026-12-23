<template>
  <div class="page">
    <a-result status="404" title="404" sub-title="Такой страницы нет">
      <template #extra>
        <a-button type="primary" @click="router.push('/')">На главную</a-button>
      </template>
    </a-result>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped>
.page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
</style>
