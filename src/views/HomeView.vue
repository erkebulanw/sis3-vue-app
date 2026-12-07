<script setup>
import { ref, onMounted } from 'vue'
import { getRecipes } from '../api/recipes'
import { isAuthenticated } from '../stores/auth'
import AppLoader from '../components/AppLoader.vue'
import ErrorMessage from '../components/ErrorMessage.vue'

const featured = ref([])
const loading = ref(false)
const error = ref('')

async function loadFeatured() {
  loading.value = true
  error.value = ''
  try {
    const data = await getRecipes(3, 0)
    featured.value = data.recipes
  } catch (e) {
    error.value = 'Failed to load featured recipes.'
  } finally {
    loading.value = false
  }
}

onMounted(loadFeatured)
</script>

<template>
  <section class="hero">
    <h2>Welcome to Recipe Book 🍳</h2>
    <p>Browse recipes from all over the world, see ingredients and step-by-step instructions.</p>
    <div class="buttons">
      <RouterLink to="/recipes" class="btn">Browse recipes</RouterLink>
      <RouterLink v-if="!isAuthenticated" to="/login" class="btn secondary">Login to manage recipes</RouterLink>
      <RouterLink v-else to="/recipes/new" class="btn secondary">+ Add recipe</RouterLink>
    </div>
  </section>

  <h3>Featured recipes</h3>
  <AppLoader v-if="loading" />
  <ErrorMessage v-else-if="error" :message="error" @retry="loadFeatured" />

  <div v-else class="grid">
    <RouterLink
      v-for="r in featured"
      :key="r.id"
      :to="{ name: 'recipe-details', params: { id: r.id } }"
      class="card"
    >
      <img :src="r.image" :alt="r.name" />
      <h4>{{ r.name }}</h4>
      <p>{{ r.cuisine }} · ⭐ {{ r.rating }}</p>
    </RouterLink>
  </div>
</template>

<style scoped>
.hero { background: #fff; padding: 28px; border-radius: 12px; margin-bottom: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,.1); }
.hero h2 { margin-top: 0; }
.hero p { color: #555; }
.buttons { display: flex; gap: 10px; flex-wrap: wrap; }
.btn { padding: 10px 16px; border-radius: 6px; background: #2d3142; color: #fff; text-decoration: none; }
.btn.secondary { background: #e3e4ea; color: #222; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.card { background: #fff; border-radius: 10px; overflow: hidden; text-decoration: none;
  color: inherit; box-shadow: 0 1px 4px rgba(0,0,0,.1); }
.card img { width: 100%; height: 150px; object-fit: cover; }
.card h4 { margin: 8px 12px 4px; }
.card p { margin: 0 12px 12px; color: #666; font-size: 13px; }
</style>