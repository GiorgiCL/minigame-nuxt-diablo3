<template>
  <div class="max-w-md mx-auto">
    <div class="card">
      <h1 class="text-3xl font-bold text-center mb-8 text-orange-500">{{ $t('auth.registerTitle') }}</h1>

      <div v-if="error" class="bg-red-900/50 border border-red-700 rounded-lg p-3 mb-4">
        <p class="text-red-300">{{ error }}</p>
      </div>

      <div v-if="success" class="bg-green-900/50 border border-green-700 rounded-lg p-3 mb-4">
        <p class="text-green-300">{{ success }}</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">{{ $t('auth.email') }}</label>
          <input
              v-model="form.email"
              type="email"
              required
              class="form-input"
              :disabled="loading"
              placeholder="your@email.com"
          >
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">{{ $t('auth.password') }}</label>
          <input
              v-model="form.password"
              type="password"
              required
              minlength="6"
              class="form-input"
              :disabled="loading"
              :placeholder="$t('auth.passwordMin')"
          >
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">{{ $t('auth.firstName') }}</label>
          <input
              v-model="form.first_name"
              type="text"
              required
              class="form-input"
              :disabled="loading"
              placeholder="John"
          >
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">{{ $t('auth.lastName') }}</label>
          <input
              v-model="form.last_name"
              type="text"
              required
              class="form-input"
              :disabled="loading"
              placeholder="Doe"
          >
        </div>

        <button
            type="submit"
            :disabled="loading"
            class="btn btn-primary w-full"
        >
          {{ loading ? $t('auth.registering') : $t('auth.registerButton') }}
        </button>
      </form>

      <p class="text-center mt-4 text-gray-400">
        {{ $t('auth.hasAccount') }}
        <NuxtLink to="/login" class="text-orange-500 hover:underline">
          {{ $t('auth.loginHere') }}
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

const form = ref({
  email: '',
  password: '',
  first_name: '',
  last_name: ''
})

const error = ref('')
const success = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''
  success.value = ''
  loading.value = true

  const result = await authStore.register(form.value)

  if (result.success) {
    success.value = 'Registration successful! Please login.'
    form.value = { email: '', password: '', first_name: '', last_name: '' }
  } else {
    error.value = result.error
  }

  loading.value = false
}

// Redirect if already authenticated
watchEffect(() => {
  if (authStore.isAuthenticated) {
    navigateTo('/dashboard')
  }
})
</script>