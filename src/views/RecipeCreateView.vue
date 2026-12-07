<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { addRecipe } from '../api/recipes'
import RecipeForm from '../components/RecipeForm.vue'

const router = useRouter()
const saving = ref(false)
const error = ref('')

async function onCreate(data) {
  saving.value = true
  error.value = ''
  try {
    const created = await addRecipe(data)
    alert(`Recipe "${created.name}" created (fake API, id: ${created.id})`)
    router.push({ name: 'recipes' })
  } catch (e) {
    error.value = 'Could not create the recipe.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <RouterLink to="/recipes">← Back to recipes</RouterLink>
  <h2>New recipe</h2>
  <RecipeForm submit-label="Create" :submitting="saving" @submit="onCreate" @cancel="router.push('/recipes')" />
  <p v-if="error" class="err">{{ error }}</p>
</template>

<style scoped>
.err { color: #b3261e; }
</style>