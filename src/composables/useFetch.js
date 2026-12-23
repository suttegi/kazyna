import { ref } from 'vue'
import { getErrorMessage } from '@/actions/api'

export function useFetch(request) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const run = async (...args) => {
    loading.value = true
    error.value = null
    try {
      data.value = await request(...args)
      return true
    } catch (e) {
      error.value = getErrorMessage(e)
      return false
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, run }
}
