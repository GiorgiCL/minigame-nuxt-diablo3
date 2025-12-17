<template>
  <div class="max-w-md mx-auto">
    <div class="card">
      <h1 class="text-3xl font-bold text-center mb-8 text-orange-500">
        {{ $t('auth.loginTitle') }}
      </h1>

      <div v-if="error" class="bg-red-900/50 border border-red-700 rounded-lg p-3 mb-4">
        <p class="text-red-300">{{ error }}</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">
            {{ $t('auth.email') }}
          </label>
          <input
              v-model="form.email"
              type="email"
              required
              class="form-input"
              placeholder="your@email.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">
            {{ $t('auth.password') }}
          </label>
          <input
              v-model="form.password"
              type="password"
              required
              minlength="6"
              class="form-input"
              :placeholder="$t('auth.passwordMin')"
          />
        </div>

        <button type="submit" class="btn btn-primary w-full">
          {{ $t('auth.loginButton') }}
        </button>
      </form>

      <div class="mt-4 text-center">
        <button
            type="button"
            class="btn btn-secondary w-full"
            @click="loginWithBattleNet"
        >
          {{ $t('auth.loginWithBattlenet') }}
        </button>
      </div>

      <p class="text-center mt-4 text-gray-400">
        {{ $t('auth.noAccount') }}
        <NuxtLink to="/register" class="text-orange-500 hover:underline">
          {{ $t('auth.registerHere') }}
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  layout: 'default'
})

const authStore = useAuthStore()
const config = useRuntimeConfig()

const form = ref({
  email: '',
  password: ''
})

const error = ref('')

const handleLogin = async () => {
  error.value = ''

  const result = await authStore.login(
      form.value.email,
      form.value.password
  )

  if (result.success) {
    await navigateTo('/dashboard')
  } else {
    error.value = result.error || 'Login failed'
  }
}

const loginWithBattleNet = () => {
  if (process.client) {
    window.location.href = `${config.public.apiBase}/api/v1/auth/battlenet`
  }
}

watchEffect(() => {
  if (authStore.isAuthenticated) {
    navigateTo('/dashboard')
  }
})
</script>
