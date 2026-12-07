<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getRecipe, updateRecipe, deleteRecipe } from '../api/recipes'
import AppLoader from '../components/AppLoader.vue'
import ErrorMessage from '../components/ErrorMessage.vue'
import RecipeForm from '../components/RecipeForm.vue'

const route = useRoute()
const router = useRouter()

const recipe = ref(null)
const loading = ref(false)
const error = ref('')
const editing = ref(false)
const saving = ref(false)
const actionError = ref('')

async function loadRecipe(id) {
  loading.value = true
  error.value = ''
  editing.value = false
  try {
    recipe.value = await getRecipe(id)
  } catch (e) {
    error.value = e.response?.status === 404
      ? 'Recipe not found.'
      : 'Failed to load the recipe. Check your connection.'
  } finally {
    loading.value = false
  }
}

// immediate: загрузить сразу; watch: перезагрузить при смене :id в адресе
watch(() => route.params.id, (id) => loadRecipe(id), { immediate: true })

async function onSave(data) {
  saving.value = true
  actionError.value = ''
  try {
    const updated = await updateRecipe(recipe.value.id, data)
    recipe.value = { ...recipe.value, ...updated }
    editing.value = false
  } catch (e) {
    actionError.value = 'Could not save changes.'
  } finally {
    saving.value = false
  }
}

async function onDelete() {
  if (!confirm('Delete this recipe?')) return
  actionError.value = ''
  try {
    await deleteRecipe(recipe.value.id)
    router.push({ name: 'recipes' })
  } catch (e) {
    actionError.value = 'Could not delete the recipe.'
  }
}
</script>

<template>
  <RouterLink to="/recipes">← Back to recipes</RouterLink>

  <AppLoader v-if="loading" />
  <ErrorMessage v-else-if="error" :message="error" @retry="loadRecipe(route.params.id)" />

  <article v-else-if="recipe" class="details">
    <img :src="recipe.image" :alt="recipe.name" />

    <div class="info">
      <template v-if="!editing">
        <h2>{{ recipe.name }}</h2>
        <p class="meta">
          {{ recipe.cuisine }} · {{ recipe.difficulty }} ·
          {{ recipe.prepTimeMinutes }} min · ⭐ {{ recipe.rating }}
        </p>

        <div class="actions">
          <button @click="editing = true">Edit</button>
          <button class="danger" @click="onDelete">Delete</button>
        </div>
        <p v-if="actionError" class="err">{{ actionError }}</p>

        <h3>Ingredients</h3>
        <ul>
          <li v-for="(item, i) in recipe.ingredients" :key="i">{{ item }}</li>
        </ul>

        <h3>Instructions</h3>
        <ol>
          <li v-for="(step, i) in recipe.instructions" :key="i">{{ step }}</li>
        </ol>
      </template>

      <template v-else>
        <h2>Edit recipe</h2>
        <RecipeForm
          :initial="recipe"
          :submitting="saving"
          submit-label="Save changes"
          @submit="onSave"
          @cancel="editing = false"
        />
        <p v-if="actionError" class="err">{{ actionError }}</p>
      </template>
    </div>
  </article>
</template>

<style scoped>
.details { display: grid; grid-template-columns: 300px 1fr; gap: 24px; margin-top: 16px; }
.details img { width: 100%; border-radius: 10px; object-fit: cover; }
.meta { color: #666; }
.actions { display: flex; gap: 8px; margin: 12px 0; }
button { padding: 8px 14px; border: 0; border-radius: 6px; background: #2d3142; color: #fff; cursor: pointer; }
button.danger { background: #b3261e; }
.err { color: #b3261e; }
@media (max-width: 700px) { .details { grid-template-columns: 1fr; } }
</style>