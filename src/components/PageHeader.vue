<template>
  <div class="page-header">
    <div class="left">
      <a-button v-if="back" type="text" @click="router.back()">
        <template #icon><arrow-left-outlined /></template>
      </a-button>
      <h2 class="title">{{ title }}</h2>
    </div>

    <div class="extra">
      <slot name="extra" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ArrowLeftOutlined } from '@ant-design/icons-vue'

defineProps({
  title: { type: String, required: true },
  back: { type: Boolean, default: false },
})

const router = useRouter()
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
}

.extra {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
