import { ref, computed } from 'vue'
import api from '../api/client'

const token = ref(localStorage.getItem('token') || '')
const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

export const isAuthenticated = computed(() => !!token.value)
export { token, user }

export async function login(username, password) {
  const { data } = await api.post('/auth/login', { username, password })
  token.value = data.accessToken ?? data.token
  user.value = {
    id: data.id,
    username: data.username,
    firstName: data.firstName,
    image: data.image,
  }
  localStorage.setItem('token', token.value)
  localStorage.setItem('user', JSON.stringify(user.value))
}

export function logout() {
  token.value = ''
  user.value = null
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}