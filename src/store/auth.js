import { defineStore, acceptHMRUpdate } from 'pinia'
import { createUser, findUserByEmail } from '@/actions/users'
import { getErrorMessage } from '@/actions/api'

const withoutPassword = ({ id, name, email, role }) => ({ id, name, email, role })

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token'),
    loading: false,
    error: null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    role: (state) => state.user?.role || null,
  },

  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      try {
        const user = await findUserByEmail(email)
        if (!user || user.password !== password) {
          this.error = 'неверный email или пароль'
          return false
        }
        this.saveSession(user)
        return true
      } catch (error) {
        this.error = getErrorMessage(error)
        return false
      } finally {
        this.loading = false
      }
    },

    async register(form) {
      this.loading = true
      this.error = null
      try {
        if (await findUserByEmail(form.email)) {
          this.error = 'этот email уже зарегистрирован'
          return false
        }
        const user = await createUser(form)
        this.saveSession(user)
        return true
      } catch (error) {
        this.error = getErrorMessage(error)
        return false
      } finally {
        this.loading = false
      }
    },

    saveSession(user) {
      this.user = withoutPassword(user)
      this.token = Date.now().toString(36) + Math.random().toString(36).slice(2)
      localStorage.setItem('user', JSON.stringify(this.user))
      localStorage.setItem('token', this.token)
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
