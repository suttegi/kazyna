<template>
  <div>
    <page-header title="Новая заявка" back />

    <a-card class="card">
      <a-alert v-if="error" type="error" :message="error" show-icon class="mb" />
      <payment-form :loading="loading" submit-text="Отправить заявку" @submit="onSubmit" />
    </a-card>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import PageHeader from '@/components/PageHeader.vue'
import PaymentForm from '@/components/PaymentForm.vue'
import { createPayment } from '@/actions/payments'
import { useFetch } from '@/composables/useFetch'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const auth = useAuthStore()

const { data, loading, error, run } = useFetch(createPayment)

const onSubmit = async (form) => {
  const ok = await run({
    ...form,
    type: 'expense',
    status: 'new',
    authorId: auth.user.id,
    authorName: auth.user.name,
  })
  if (!ok) return
  message.success('Заявка отправлена')
  router.push(`/payments/${data.value.id}`)
}
</script>

<style scoped>
.card {
  max-width: 560px;
  border-radius: 12px;
}

.mb {
  margin-bottom: 16px;
}
</style>
