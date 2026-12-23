<template>
  <a-layout class="layout">
    <a-layout-sider breakpoint="lg" collapsed-width="0" theme="light" class="sider">
      <div class="logo">
        <span>kazyna</span>
      </div>

      <a-menu mode="inline" :selected-keys="[selectedKey]">
        <a-menu-item v-for="item in menu" :key="item.path" @click="router.push(item.path)">
          <span>{{ item.label }}</span>
        </a-menu-item>
      </a-menu>

      <div class="bottom">
        <div class="user">
          <span class="name">{{ auth.user?.name }}</span>
          <a-tag>{{ roles[auth.role] }}</a-tag>
        </div>
        <a-button block @click="onLogout">
          <template #icon><logout-outlined /></template>
          Выйти
        </a-button>
      </div>
    </a-layout-sider>

    <a-layout class="main">
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { LogoutOutlined } from '@ant-design/icons-vue'
import { useAuthStore } from '@/store/auth'
import { roles } from '@/composables/useLabels'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const allMenu = [
  { path: '/payments', label: 'заявки' },
  { path: '/payments/new', label: 'новая заявка', roles: ['initiator'] },
  { path: '/cash', label: 'касса', roles: ['owner', 'accountant'] },
  { path: '/users', label: 'пользователи', roles: ['owner'] },
]

const menu = computed(() => allMenu.filter((item) => !item.roles || item.roles.includes(auth.role)))

const selectedKey = computed(() => {
  if (route.path === '/payments/new') return '/payments/new'
  return allMenu.find((item) => route.path.startsWith(item.path))?.path
})

const onLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
  background: #f5f5f5;
}

.sider {
  background: transparent;
}

.sider :deep(.ant-menu) {
  background: transparent;
  border-inline-end: none;
}

.sider :deep(.ant-layout-sider-children) {
  display: flex;
  flex-direction: column;
}

.main {
  margin: 16px;
  border-radius: 16px;
  background: white;
  overflow: hidden;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 64px;
  padding: 0 24px;
  font-size: 20px;
  font-weight: 700;
}

.bottom {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
  padding: 16px;
  border-top: 1px solid #e5e5e5;
}

.user {
  display: flex;
  align-items: center;
  gap: 8px;
}

.name {
  font-weight: 500;
}

.content {
  padding: 24px;
}
</style>
