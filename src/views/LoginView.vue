<template>
  <auth-card title="kazyna" subtitle="войдите или зарегайтесь">
    <a-form :model="form" layout="vertical" @finish="onSubmit">
      <a-form-item
        label="Email"
        name="email"
        :rules="[
          { required: true, message: 'введите емайл' },
          { type: 'email', message: 'неверный формат емайл' },
        ]"
      >
        <a-input v-model:value="form.email" size="large" />
      </a-form-item>

      <a-form-item
        label="пароль"
        name="password"
        :rules="[{ required: true, message: 'введите пасс' }]"
      >
        <a-input-password v-model:value="form.password" size="large" />
      </a-form-item>

      <a-alert v-if="auth.error" type="error" :message="auth.error" show-icon class="mb" />

      <a-button type="primary" html-type="submit" size="large" block :loading="auth.loading">
        Войти
      </a-button>
    </a-form>

    <template #footer>
      Нет аккаунта? <router-link to="/register">Зарегистрироваться</router-link>
    </template>
  </auth-card>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AuthCard from '@/components/AuthCard.vue'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const form = reactive({ email: '', password: '' })

onMounted(() => (auth.error = null))

const onSubmit = async () => {
  const ok = await auth.login(form.email, form.password)
  if (!ok) return
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/payments'
  router.push(redirect)
}
</script>

<style scoped>
.mb {
  margin-bottom: 16px;
}
</style>
