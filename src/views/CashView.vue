<template>
  <div>
    <page-header title="Касса">
      <template v-if="isAccountant" #extra>
        <a-button type="primary" @click="modalOpen = true">
          <template #icon><plus-outlined /></template>
          Добавить приход
        </a-button>
      </template>
    </page-header>

    <state-box :loading="loading" :error="error" @retry="load">
      <a-row :gutter="[16, 16]" class="stats">
        <a-col :xs="24" :md="8">
          <a-card>
            <a-statistic
              title="Приходы"
              :value="income"
              :formatter="formatValue"
              :value-style="{ color: '#389e0d' }"
            />
          </a-card>
        </a-col>
        <a-col :xs="24" :md="8">
          <a-card>
            <a-statistic
              title="Расходы"
              :value="expense"
              :formatter="formatValue"
              :value-style="{ color: '#cf1322' }"
            />
          </a-card>
        </a-col>
        <a-col :xs="24" :md="8">
          <a-card>
            <a-statistic title="Остаток" :value="balance" :formatter="formatValue" />
          </a-card>
        </a-col>
      </a-row>

      <a-card title="Операции">
        <a-table
          :columns="columns"
          :data-source="operations"
          row-key="id"
          :pagination="{ pageSize: 8 }"
          :custom-row="(record) => ({ onClick: () => router.push(`/payments/${record.id}`) })"
          class="table"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'type'">
              <a-tag :color="record.type === 'income' ? 'green' : 'red'">
                {{ types[record.type] }}
              </a-tag>
            </template>
            <template v-else-if="column.key === 'amount'">{{ money(record.amount) }}</template>
            <template v-else-if="column.key === 'createdAt'">{{ date(record.createdAt) }}</template>
          </template>
        </a-table>
      </a-card>
    </state-box>

    <a-modal v-model:open="modalOpen" title="Новый приход" :footer="null" destroy-on-close>
      <payment-form :loading="saving" submit-text="Добавить" @submit="addIncome" />
    </a-modal>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import PageHeader from '@/components/PageHeader.vue'
import StateBox from '@/components/StateBox.vue'
import PaymentForm from '@/components/PaymentForm.vue'
import { createPayment, getPayments } from '@/actions/payments'
import { getErrorMessage } from '@/actions/api'
import { useFetch } from '@/composables/useFetch'
import { useFormat } from '@/composables/useFormat'
import { useRole } from '@/composables/useRole'
import { types } from '@/composables/useLabels'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const auth = useAuthStore()
const { isAccountant } = useRole()
const { money, date } = useFormat()

const { data, loading, error, run } = useFetch(getPayments)
const load = () => run({ status: 'paid' })

onMounted(load)

const operations = computed(() => data.value || [])

const sumByType = (type) =>
  operations.value
    .filter((item) => item.type === type)
    .reduce((sum, item) => sum + Number(item.amount), 0)

const income = computed(() => sumByType('income'))
const expense = computed(() => sumByType('expense'))
const balance = computed(() => income.value - expense.value)

const formatValue = ({ value }) => money(value)

const columns = [
  { title: '№', dataIndex: 'id', key: 'id', width: 70 },
  { title: 'Название', dataIndex: 'title', key: 'title' },
  { title: 'Тип', key: 'type' },
  { title: 'Категория', dataIndex: 'category', key: 'category' },
  { title: 'Сумма', key: 'amount' },
  { title: 'Дата', key: 'createdAt' },
]

const modalOpen = ref(false)
const saving = ref(false)

const addIncome = async (form) => {
  saving.value = true
  try {
    const created = await createPayment({
      ...form,
      type: 'income',
      status: 'paid',
      authorId: auth.user.id,
      authorName: auth.user.name,
    })
    data.value = [created, ...operations.value]
    modalOpen.value = false
    message.success('Приход добавлен')
  } catch (e) {
    message.error(getErrorMessage(e))
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.stats {
  margin-bottom: 16px;
}

.table :deep(.ant-table-row) {
  cursor: pointer;
}
</style>
