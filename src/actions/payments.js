import { api, getList } from '@/actions/api'

export const getPayments = (params = {}) =>
  getList('/payments', { sortBy: 'createdAt', order: 'desc', ...params })

export const getPayment = async (id) => (await api.get(`/payments/${id}`)).data

export const createPayment = async (body) =>
  (await api.post('/payments', { ...body, createdAt: new Date().toISOString() })).data

export const updatePayment = async (id, body) => (await api.put(`/payments/${id}`, body)).data

export const deletePayment = (id) => api.delete(`/payments/${id}`)
