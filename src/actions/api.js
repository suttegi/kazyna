import axios from 'axios'
import { useAuthStore } from '@/store/auth'

export const api = axios.create({
  baseURL: 'https://6b2c0ba4834721165eb5a9b7.mockapi.io/api/v1',
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.token) config.headers.Authorization = `Bearer ${auth.token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.message = 'сервер недоступен, проверьте интернет'
    } else if (error.response.status === 401) {
      error.message = 'сессия истекла, войдите заново'
      useAuthStore().logout()
      window.location.hash = '#/login'
    } else if (error.response.status === 404) {
      error.message = 'не найдено'
    } else {
      error.message = `ошибка сервера (${error.response.status})`
    }
    return Promise.reject(error)
  },
)

export const getErrorMessage = (error) => error?.message || 'что-то пошло не так'

export const getList = async (url, params) => {
  try {
    const { data } = await api.get(url, { params })
    return data
  } catch (error) {
    if (error.response?.status === 404) return []
    throw error
  }
}
