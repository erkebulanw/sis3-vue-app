<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/client'
import { logout } from '../stores/auth'
import AppLoader from '../components/AppLoader.vue'
import ErrorMessage from '../components/ErrorMessage.vue'

const router = useRouter()
const profile = ref(null)
const loading = ref(false)
const error = ref('')

async function loadProfile() {
  loading.value = true
  error.value = ''
  try {
    profile.value = (await api.get('/auth/me')).data
  } catch (e) {
    if (e.response?.status === 401 || e.response?.status === 403) {
      logout()
      router.push({ name: 'login' })
      return
    }
    error.value = 'Failed to load profile.'
  } finally {
    loading.value = false
  }
}

function onLogout() {
  logout()
  router.push({ name: 'home' })
}

onMounted(loadProfile)
</script>

<template>
  <h2>Profile</h2>
  <AppLoader v-if="loading" />
  <ErrorMessage v-else-if="error" :message="error" @retry="loadProfile" />

  <div v-else-if="profile" class="card">
    <img :src="profile.image" :alt="profile.username" />
    <div>
      <h3>{{ profile.firstName }} {{ profile.lastName }}</h3>
      <p>@{{ profile.username }}</p>
      <p>{{ profile.email }}</p>
      <button @click="onLogout">Logout</button>
    </div>
  </div>
</template>

<style scoped>
.card { display: flex; gap: 20px; align-items: center; background: #fff; padding: 20px;
  border-radius: 10px; box-shadow: 0 1px 4px rgba(0,0,0,.1); }
.card img { width: 96px; height: 96px; border-radius: 50%; background: #eee; }
button { padding: 8px 14px; border: 0; border-radius: 6px; background: #b3261e; color: #fff; cursor: pointer; }
</style>