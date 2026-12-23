<template>
  <a-config-provider :locale="ruRU">
    <router-view />
  </a-config-provider>
</template>

<script setup>
import ruRU from 'ant-design-vue/es/locale/ru_RU'
</script>
