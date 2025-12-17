<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// Import CSS directly in app.vue instead of nuxt.config.ts
import '~/assets/css/main.css'

useHead({
  title: 'Diablo 3 Minigame',
  meta: [
    { name: 'description', content: 'Diablo 3 API Tester with Minigame' }
  ]
})
</script>