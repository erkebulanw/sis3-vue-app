<script setup>
import { reactive } from 'vue'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  submitting: Boolean,
  submitLabel: { type: String, default: 'Save' },
})
const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  name: props.initial.name ?? '',
  cuisine: props.initial.cuisine ?? '',
  difficulty: props.initial.difficulty ?? 'Easy',
  prepTimeMinutes: props.initial.prepTimeMinutes ?? 10,
})

function onSubmit() {
  emit('submit', { ...form, prepTimeMinutes: Number(form.prepTimeMinutes) })
}
</script>

<template>
  <div class="form">
    <label>Name
      <input v-model="form.name" required />
    </label>
    <label>Cuisine
      <input v-model="form.cuisine" />
    </label>
    <label>Difficulty
      <select v-model="form.difficulty">
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>
    </label>
    <label>Prep time (min)
      <input v-model="form.prepTimeMinutes" type="number" min="0" />
    </label>

    <div class="actions">
      <button :disabled="submitting || !form.name.trim()" @click="onSubmit">
        {{ submitting ? 'Saving...' : submitLabel }}
      </button>
      <button type="button" class="secondary" @click="emit('cancel')">Cancel</button>
    </div>
  </div>
</template>

<style scoped>
.form { background: #fff; padding: 16px; border-radius: 10px; display: grid; gap: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,.1); }
label { display: grid; gap: 4px; font-size: 14px; }
input, select { padding: 8px; border: 1px solid #ccc; border-radius: 6px; }
.actions { display: flex; gap: 8px; }
button { padding: 8px 14px; border: 0; border-radius: 6px; background: #2d3142; color: #fff; cursor: pointer; }
button.secondary { background: #e3e4ea; color: #222; }
button:disabled { opacity: .5; cursor: not-allowed; }
</style>