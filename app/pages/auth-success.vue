<template>
  <div class="max-w-md mx-auto text-center">
    <div class="card">
      <h1 class="text-3xl font-bold mb-4 text-green-500">🎉 {{ $t('auth.successTitle') }}</h1>
      <p class="text-gray-300 mb-6">
        {{ $t('auth.successMessage') }}
      </p>

      <div class="space-y-4">
        <button @click="goToDashboard" class="btn btn-primary w-full">
          {{ $t('home.goDashboard') }}
        </button>
        <NuxtLink to="/diablo3" class="btn btn-secondary w-full">
          {{ $t('home.testDiablo3') }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  layout: 'default'
})

const authStore = useAuthStore()

const goToDashboard = () => {
  navigateTo('/dashboard')
}

onMounted(async () => {
  await authStore.checkAuth()
})
</script>