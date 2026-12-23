<template>
  <a-form :model="form" :rules="rules" layout="vertical" @finish="onFinish">
    <a-form-item label="Название" name="title">
      <a-input v-model:value="form.title" placeholder="бумага для офиса" />
    </a-form-item>

    <a-form-item label="Сумма, ₸" name="amount">
      <a-input-number v-model:value="form.amount" :min="0" :step="1000" style="width: 100%" />
    </a-form-item>

    <a-form-item label="Категория" name="category">
      <a-select v-model:value="form.category" :options="categoryOptions" placeholder="Выберите" />
    </a-form-item>

    <a-form-item label="Комментарий" name="comment">
      <a-textarea v-model:value="form.comment" :rows="3" />
    </a-form-item>

    <a-button type="primary" html-type="submit" :loading="loading" block>
      {{ submitText }}
    </a-button>
  </a-form>
</template>

<script setup>
import { reactive } from 'vue'
import { useLabels } from '@/composables/useLabels'

defineProps({
  loading: { type: Boolean, default: false },
  submitText: { type: String, default: 'Сохранить' },
})

const emit = defineEmits(['submit'])

const { categoryOptions } = useLabels()

const form = reactive({
  title: '',
  amount: null,
  category: undefined,
  comment: '',
})

const rules = {
  title: [
    { required: true, message: 'Введите название' },
    { min: 3, message: 'Минимум 3 символа' },
  ],
  amount: [
    { required: true, message: 'Сумма обязательна' },
    {
      validator: (_rule, value) =>
        value == null || value > 0
          ? Promise.resolve()
          : Promise.reject('Сумма должна быть больше нуля'),
    },
  ],
  category: [{ required: true, message: 'Выберите категорию' }],
}

const onFinish = () => {
  emit('submit', { ...form, amount: Number(form.amount) })
}
</script>
