<template>
  <a-card hoverable class="payment-card" @click="emit('open', payment.id)">
    <div class="top">
      <span class="number">№ {{ payment.id }}</span>
      <status-tag :status="payment.status" />
    </div>

    <h3 class="title">{{ payment.title }}</h3>

    <div class="amount" :class="payment.type">
      {{ payment.type === 'income' ? '+' : '−' }} {{ money(payment.amount) }}
    </div>

    <div class="meta">
      <span>{{ payment.category }}</span>
      <span>{{ payment.authorName }}</span>
      <span>{{ date(payment.createdAt) }}</span>
    </div>

    <div v-if="$slots.actions" class="actions" @click.stop>
      <slot name="actions" />
    </div>
  </a-card>
</template>

<script setup>
import StatusTag from '@/components/StatusTag.vue'
import { useFormat } from '@/composables/useFormat'

defineProps({
  payment: { type: Object, required: true },
})

const emit = defineEmits(['open'])

const { money, date } = useFormat()
</script>

<style scoped>
.payment-card {
  height: 100%;
  border-radius: 12px;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.number {
  color: #8c8c8c;
  font-size: 13px;
}

.title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}

.amount {
  margin-bottom: 8px;
  font-size: 20px;
  font-weight: 600;
}

.amount.income {
  color: #389e0d;
}

.amount.expense {
  color: #cf1322;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  color: #8c8c8c;
  font-size: 13px;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}
</style>
