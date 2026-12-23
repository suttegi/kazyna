import { api, getList } from '@/actions/api'

export const getUsers = () => getList('/users')

export const getUser = async (id) => (await api.get(`/users/${id}`)).data

export const findUserByEmail = async (email) => {
  const users = await getList('/users', { email })
  return users.find((user) => user.email === email) || null
}

export const createUser = async (body) => (await api.post('/users', body)).data

export const updateUser = async (id, body) => (await api.put(`/users/${id}`, body)).data

export const deleteUser = (id) => api.delete(`/users/${id}`)
