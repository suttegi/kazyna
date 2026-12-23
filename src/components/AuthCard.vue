<template>
  <div class="auth-page">
    <a-card class="auth-card" :bordered="false">
      <h1 class="title">{{ title }}</h1>
      <p class="subtitle">{{ subtitle }}</p>

      <slot />

      <div v-if="$slots.footer" class="footer">
        <slot name="footer" />
      </div>
    </a-card>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<style scoped>
.auth-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 16px;
  background: #f0f2f5;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  border-radius: 16px;
  text-align: center;
}

.title {
  margin: 0 0 4px;
  font-size: 26px;
  font-weight: 600;
}

.subtitle {
  margin-bottom: 24px;
  color: #595959;
}

.footer {
  margin-top: 16px;
}

.footer :deep(a) {
  color: #0958d9;
}

:deep(.ant-form) {
  text-align: left;
}
</style>
