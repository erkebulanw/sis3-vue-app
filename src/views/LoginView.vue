<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../stores/auth'

const route = useRoute()
const router = useRouter()

const username = ref('emilys')
const password = ref('emilyspass')
const loading = ref(false)
const error = ref('')

async function onSubmit() {
  loading.value = true
  error.value = ''
  try {
    await login(username.value, password.value)
    router.push(route.query.redirect || '/profile')
  } catch (e) {
    error.value = e.response?.status === 400
      ? 'Wrong username or password.'
      : 'Login failed. Check your connection.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="box">
    <h2>Login</h2>
    <p v-if="route.query.redirect" class="hint">Please log in to continue.</p>

    <label>Username
      <input v-model="username" @keyup.enter="onSubmit" />
    </label>
    <label>Password
      <input v-model="password" type="password" @keyup.enter="onSubmit" />
    </label>

    <p v-if="error" class="err">{{ error }}</p>

    <button :disabled="loading" @click="onSubmit">
      {{ loading ? 'Signing in...' : 'Sign in' }}
    </button>
  </div>
</template>

<style scoped>
.box { max-width: 360px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 10px;
  display: grid; gap: 12px; box-shadow: 0 1px 4px rgba(0,0,0,.1); }
label { display: grid; gap: 4px; font-size: 14px; }
input { padding: 8px; border: 1px solid #ccc; border-radius: 6px; }
button { padding: 10px; border: 0; border-radius: 6px; background: #2d3142; color: #fff; cursor: pointer; }
button:disabled { opacity: .5; }
.err { color: #b3261e; margin: 0; }
.hint { color: #666; margin: 0; }
</style>