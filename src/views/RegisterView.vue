<template>
  <auth-card title="регистрация" subtitle="создайте аккаунт">
    <a-form :model="form" :rules="rules" layout="vertical" @finish="onSubmit">
      <a-form-item label="имя" name="name">
        <a-input v-model:value="form.name" size="large" />
      </a-form-item>

      <a-form-item label="емайл" name="email">
        <a-input v-model:value="form.email" size="large" />
      </a-form-item>

      <a-form-item label="роль" name="role">
        <a-select v-model:value="form.role" :options="roleOptions" size="large" />
      </a-form-item>

      <a-form-item label="пасс" name="password">
        <a-input-password v-model:value="form.password" size="large" />
      </a-form-item>

      <a-form-item label="повторите пасс" name="confirm">
        <a-input-password v-model:value="form.confirm" size="large" />
      </a-form-item>

      <a-alert v-if="auth.error" type="error" :message="auth.error" show-icon class="mb" />

      <a-button type="primary" html-type="submit" size="large" block :loading="auth.loading">
        Зарегистрироваться
      </a-button>
    </a-form>

    <template #footer> Уже есть аккаунт? <router-link to="/login">Войти</router-link> </template>
  </auth-card>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import AuthCard from '@/components/AuthCard.vue'
import { useAuthStore } from '@/store/auth'
import { useLabels } from '@/composables/useLabels'

const auth = useAuthStore()
const router = useRouter()
const { roleOptions } = useLabels()

const form = reactive({
  name: '',
  email: '',
  role: 'initiator',
  password: '',
  confirm: '',
})

const rules = {
  name: [{ required: true, message: 'введите имя' }],
  email: [
    { required: true, message: 'введите емайл' },
    { type: 'email', message: 'неверный формат емайл' },
  ],
  role: [{ required: true, message: 'выберите роль' }],
  password: [
    { required: true, message: 'введите пароль' },
    { min: 6, message: 'минимум 6 символов' },
  ],
  confirm: [
    { required: true, message: 'повторите пароль' },
    {
      validator: (_rule, value) =>
        !value || value === form.password
          ? Promise.resolve()
          : Promise.reject('пароли не совпадают'),
    },
  ],
}

onMounted(() => (auth.error = null))

const onSubmit = async () => {
  const { name, email, role, password } = form
  const ok = await auth.register({ name, email, role, password })
  if (ok) router.push('/payments')
}
</script>

<style scoped>
.mb {
  margin-bottom: 16px;
}
</style>
