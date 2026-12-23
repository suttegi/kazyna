<template>
  <a-config-provider :locale="ruRU" :theme="theme">
    <router-view />
  </a-config-provider>
</template>

<script setup>
import ruRU from 'ant-design-vue/es/locale/ru_RU'

const theme = { token: { colorPrimary: '#0958d9' } }
</script>
