<template>
  <div v-if="loading" class="center">
    <a-spin size="large" />
  </div>

  <a-result v-else-if="error" status="warning" title="Не удалось загрузить" :sub-title="error">
    <template #extra>
      <a-button type="primary" @click="emit('retry')">Повторить</a-button>
    </template>
  </a-result>

  <div v-else-if="empty" class="center">
    <a-empty :description="emptyText" />
  </div>

  <slot v-else />
</template>

<script setup>
defineProps({
  loading: { type: Boolean, default: false },
  error: { type: String, default: null },
  empty: { type: Boolean, default: false },
  emptyText: { type: String, default: 'Пока ничего нет' },
})

const emit = defineEmits(['retry'])
</script>

<style scoped>
.center {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}
</style>
