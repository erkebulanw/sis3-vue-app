<script setup>
import { ref, onMounted } from 'vue'
import { getRecipes } from '../api/recipes'
import AppLoader from '../components/AppLoader.vue'
import ErrorMessage from '../components/ErrorMessage.vue'

const recipes = ref([])
const loading = ref(false)
const error = ref('')

async function loadRecipes() {
  loading.value = true
  error.value = ''
  try {
    const data = await getRecipes()
    recipes.value = data.recipes
  } catch (e) {
    error.value = 'Failed to load recipes. Check your connection.'
  } finally {
    loading.value = false
  }
}

onMounted(loadRecipes)
</script>

<template>
  <h2>Recipes</h2>

  <AppLoader v-if="loading" />
  <ErrorMessage v-else-if="error" :message="error" @retry="loadRecipes" />

  <div v-else class="grid">
    <RouterLink
      v-for="r in recipes"
      :key="r.id"
      :to="{ name: 'recipe-details', params: { id: r.id } }"
      class="card"
    >
      <img :src="r.image" :alt="r.name" />
      <h3>{{ r.name }}</h3>
      <p>{{ r.cuisine }} · {{ r.difficulty }} · ⭐ {{ r.rating }}</p>
    </RouterLink>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.card { background: #fff; border-radius: 10px; overflow: hidden; text-decoration: none;
  color: inherit; box-shadow: 0 1px 4px rgba(0,0,0,.1); }
.card img { width: 100%; height: 150px; object-fit: cover; }
.card h3 { margin: 8px 12px 4px; font-size: 16px; }
.card p { margin: 0 12px 12px; color: #666; font-size: 13px; }
</style>