<template>
  <div class="text-center">
    <h1 class="text-4xl font-bold mb-8 text-orange-500">
      🎮 {{ $t('home.title') }}
    </h1>

    <p class="text-xl text-gray-300 mb-8">
      {{ $t('home.subtitle') }}
    </p>

    <div class="max-w-md mx-auto space-y-4">
      <template v-if="authStore.isAuthenticated">
        <div class="bg-green-900/20 border border-green-700 rounded-lg p-4 mb-6">
          <h3 class="text-green-400 font-semibold mb-2">✅ {{ $t('home.welcomeTitle') }}</h3>
          <p class="text-sm text-gray-300">
            {{ $t('home.welcomeMessage', { name: `${authStore.user?.first_name} ${authStore.user?.last_name}` }) }}
          </p>
        </div>

        <NuxtLink to="/dashboard" class="btn btn-primary w-full block text-center">
          {{ $t('home.goDashboard') }}
        </NuxtLink>
        <NuxtLink to="/diablo3" class="btn btn-secondary w-full block text-center">
          {{ $t('home.testDiablo3') }}
        </NuxtLink>
      </template>
      <template v-else>
        <div class="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-6">
          <h3 class="text-orange-400 font-semibold mb-2">🔐 {{ $t('home.getStartedTitle') }}</h3>
          <p class="text-sm text-gray-300">
            {{ $t('home.getStartedMessage') }}
          </p>
        </div>

        <NuxtLink to="/login" class="btn btn-primary w-full block text-center">
          {{ $t('auth.loginButton') }}
        </NuxtLink>
        <NuxtLink to="/register" class="btn btn-secondary w-full block text-center">
          {{ $t('auth.registerButton') }}
        </NuxtLink>

        <div class="mt-6 p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
          <h4 class="text-blue-400 font-medium mb-2">🎮 {{ $t('home.featuresTitle') }}</h4>
          <ul class="text-sm text-gray-300 space-y-1">
            <li>• {{ $t('home.feature1') }}</li>
            <li>• {{ $t('home.feature2') }}</li>
            <li>• {{ $t('home.feature3') }}</li>
            <li>• {{ $t('home.feature4') }}</li>
          </ul>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  layout: 'default'
})

const authStore = useAuthStore()
</script>