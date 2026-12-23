<template>
  <div>
    <page-header title="Пользователи" />

    <state-box :loading="loading" :error="error" :empty="users.length === 0" @retry="run">
      <a-card>
        <a-table :columns="columns" :data-source="users" row-key="id" :pagination="false">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'role'">
              <a-tag v-if="record.id === auth.user.id">{{ roles[record.role] }}</a-tag>
              <a-select
                v-else
                :value="record.role"
                :options="roleOptions"
                style="width: 150px"
                @change="(role) => changeRole(record, role)"
              />
            </template>

            <template v-else-if="column.key === 'actions'">
              <a-popconfirm
                v-if="record.id !== auth.user.id"
                title="Удалить пользователя?"
                ok-text="Да"
                cancel-text="Нет"
                @confirm="remove(record.id)"
              >
                <a-button danger size="small">Удалить</a-button>
              </a-popconfirm>
            </template>
          </template>
        </a-table>
      </a-card>
    </state-box>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import PageHeader from '@/components/PageHeader.vue'
import StateBox from '@/components/StateBox.vue'
import { deleteUser, getUsers, updateUser } from '@/actions/users'
import { getErrorMessage } from '@/actions/api'
import { useFetch } from '@/composables/useFetch'
import { roles, useLabels } from '@/composables/useLabels'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()
const { roleOptions } = useLabels()

const { data, loading, error, run } = useFetch(getUsers)

onMounted(run)

const users = computed(() => data.value || [])

const columns = [
  { title: 'Имя', dataIndex: 'name', key: 'name' },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { title: 'Роль', key: 'role' },
  { title: '', key: 'actions', width: 120 },
]

const changeRole = async (user, role) => {
  try {
    const updated = await updateUser(user.id, { role })
    data.value = users.value.map((u) => (u.id === user.id ? updated : u))
    message.success('Роль изменена')
  } catch (e) {
    message.error(getErrorMessage(e))
  }
}

const remove = async (id) => {
  try {
    await deleteUser(id)
    data.value = users.value.filter((u) => u.id !== id)
    message.success('Пользователь удалён')
  } catch (e) {
    message.error(getErrorMessage(e))
  }
}
</script>
