<template>
  <div>
    <page-header title="заявки">
      <template #extra>
        <a-button v-if="isInitiator" type="primary" @click="router.push('/payments/new')">
          <template #icon><plus-outlined /></template>
          новая заявка
        </a-button>
      </template>
    </page-header>

    <div class="filters">
      <a-input-search v-model:value="search" placeholder="поиск по названию" allow-clear />
      <a-select
        v-model:value="filters.status"
        :options="statusOptions"
        placeholder="все статусы"
        allow-clear
      />
      <a-radio-group v-model:value="filters.type" button-style="solid">
        <a-radio-button value="">все</a-radio-button>
        <a-radio-button value="expense">расходы</a-radio-button>
        <a-radio-button value="income">приходы</a-radio-button>
      </a-radio-group>
    </div>

    <state-box
      :loading="loading"
      :error="error"
      :empty="visiblePayments.length === 0"
      empty-text="заявок не найдено"
      @retry="load"
    >
      <a-row :gutter="[16, 16]">
        <a-col v-for="payment in visiblePayments" :key="payment.id" :xs="24" :md="12" :xl="8">
          <payment-card :payment="payment" @open="openPayment">
            <template v-if="canDelete(payment)" #actions>
              <a-popconfirm
                title="удалить заявку?"
                ok-text="да"
                cancel-text="нет"
                @confirm="remove(payment.id)"
              >
                <a-button danger size="small">Удалить</a-button>
              </a-popconfirm>
            </template>
          </payment-card>
        </a-col>
      </a-row>
    </state-box>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import PageHeader from '@/components/PageHeader.vue'
import StateBox from '@/components/StateBox.vue'
import PaymentCard from '@/components/PaymentCard.vue'
import { deletePayment, getPayments } from '@/actions/payments'
import { getErrorMessage } from '@/actions/api'
import { useFetch } from '@/composables/useFetch'
import { useRole } from '@/composables/useRole'
import { useLabels } from '@/composables/useLabels'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const auth = useAuthStore()
const { isInitiator, canDelete } = useRole()
const { statusOptions } = useLabels()

const { data: payments, loading, error, run } = useFetch(getPayments)

const search = ref('')
const filters = reactive({ status: undefined, type: '' })

const load = () => {
  const params = {}
  if (filters.status) params.status = filters.status
  if (filters.type) params.type = filters.type
  run(params)
}

onMounted(load)

watch(filters, load)

const visiblePayments = computed(() => {
  let list = payments.value || []
  if (isInitiator.value) list = list.filter((p) => p.authorId === auth.user.id)
  if (search.value) {
    const text = search.value.toLowerCase()
    list = list.filter((p) => p.title.toLowerCase().includes(text))
  }
  return list
})

const openPayment = (id) => router.push(`/payments/${id}`)

const remove = async (id) => {
  try {
    await deletePayment(id)
    payments.value = payments.value.filter((p) => p.id !== id)
    message.success('заявка удалена')
  } catch (e) {
    message.error(getErrorMessage(e))
  }
}
</script>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.filters > :deep(.ant-input-search) {
  max-width: 280px;
}

.filters > :deep(.ant-select) {
  width: 180px;
}
</style>
