<template>
  <a-tag :color="info.color">{{ info.label }}</a-tag>
</template>

<script setup>
import { computed } from 'vue'
import { statuses } from '@/composables/useLabels'

const props = defineProps({
  status: { type: String, required: true },
})

const info = computed(() => statuses[props.status] || { label: props.status, color: 'default' })
</script>
