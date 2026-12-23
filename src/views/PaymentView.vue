<template>
  <div>
    <page-header :title="`Заявка № ${id}`" back>
      <template v-if="payment" #extra>
        <template v-if="canApprove(payment)">
          <a-button type="primary" :loading="saving" @click="changeStatus('approved')">
            Одобрить
          </a-button>
          <a-button danger :loading="saving" @click="changeStatus('rejected')">Отклонить</a-button>
        </template>

        <a-button
          v-if="canPay(payment)"
          type="primary"
          :loading="saving"
          @click="changeStatus('paid')"
        >
          Оплатить
        </a-button>

        <a-popconfirm
          v-if="canDelete(payment)"
          title="Удалить заявку?"
          ok-text="Да"
          cancel-text="Нет"
          @confirm="remove"
        >
          <a-button danger>Удалить</a-button>
        </a-popconfirm>
      </template>
    </page-header>

    <state-box :loading="loading" :error="error" :empty="!payment" @retry="load">
      <a-card class="card">
        <a-descriptions :column="1" bordered>
          <a-descriptions-item label="Название">{{ payment.title }}</a-descriptions-item>
          <a-descriptions-item label="Статус">
            <status-tag :status="payment.status" />
          </a-descriptions-item>
          <a-descriptions-item label="Тип">{{ types[payment.type] }}</a-descriptions-item>
          <a-descriptions-item label="Сумма">{{ money(payment.amount) }}</a-descriptions-item>
          <a-descriptions-item label="Категория">{{ payment.category }}</a-descriptions-item>
          <a-descriptions-item label="Автор">{{ payment.authorName }}</a-descriptions-item>
          <a-descriptions-item label="Создана">{{ date(payment.createdAt) }}</a-descriptions-item>
          <a-descriptions-item label="Комментарий">
            {{ payment.comment || '—' }}
          </a-descriptions-item>
        </a-descriptions>
      </a-card>
    </state-box>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import PageHeader from '@/components/PageHeader.vue'
import StateBox from '@/components/StateBox.vue'
import StatusTag from '@/components/StatusTag.vue'
import { deletePayment, getPayment, updatePayment } from '@/actions/payments'
import { getErrorMessage } from '@/actions/api'
import { useFetch } from '@/composables/useFetch'
import { useRole } from '@/composables/useRole'
import { useFormat } from '@/composables/useFormat'
import { types } from '@/composables/useLabels'
import { useAuthStore } from '@/store/auth'

const props = defineProps({
  id: { type: String, required: true },
})

const router = useRouter()
const auth = useAuthStore()
const { isInitiator, canApprove, canPay, canDelete } = useRole()
const { money, date } = useFormat()

const { data: payment, loading, error, run } = useFetch(getPayment)
const saving = ref(false)

const load = async () => {
  payment.value = null
  await run(props.id)
  if (payment.value && isInitiator.value && payment.value.authorId !== auth.user.id) {
    payment.value = null
    error.value = 'Это чужая заявка'
  }
}

onMounted(load)

watch(() => props.id, load)

const changeStatus = async (status) => {
  saving.value = true
  try {
    payment.value = await updatePayment(props.id, { status })
    message.success('Статус обновлён')
  } catch (e) {
    message.error(getErrorMessage(e))
  } finally {
    saving.value = false
  }
}

const remove = async () => {
  try {
    await deletePayment(props.id)
    message.success('Заявка удалена')
    router.push('/payments')
  } catch (e) {
    message.error(getErrorMessage(e))
  }
}
</script>

<style scoped>
.card {
  max-width: 720px;
  border-radius: 12px;
}
</style>
