<script setup>
defineProps({ message: String })
defineEmits(['retry'])
</script>

<template>
  <div class="error">
    <p>⚠️ {{ message }}</p>
    <button @click="$emit('retry')">Try again</button>
  </div>
</template>

<style scoped>
.error { background: #fdecea; color: #b3261e; padding: 16px; border-radius: 8px; text-align: center; }
button { margin-top: 8px; cursor: pointer; }
</style>