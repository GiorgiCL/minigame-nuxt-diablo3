<template>
  <div class="max-w-5xl mx-auto space-y-8">
    <!-- Title -->
    <h1 class="text-3xl font-bold text-orange-500">
      {{ $t('dashboard.title') }}
    </h1>

    <!-- User Info -->
    <div class="bg-neutral-800 border border-neutral-700 rounded-xl p-6 space-y-2">
      <h2 class="text-xl font-semibold mb-3">
        {{ $t('dashboard.userInfoTitle') }}
      </h2>

      <p>
        <strong>{{ $t('dashboard.email') }}:</strong>
        {{ authStore.user?.email }}
      </p>

      <p>
        <strong>{{ $t('dashboard.name') }}:</strong>
        {{ authStore.user?.first_name }} {{ authStore.user?.last_name }}
      </p>

      <p>
        <strong>{{ $t('dashboard.role') }}:</strong>
        {{ authStore.user?.role }}
      </p>

      <p>
        <strong>{{ $t('dashboard.authMethod') }}:</strong>
        {{ $t('dashboard.cookieBased') }}
      </p>
    </div>

    <!-- Quick Actions -->
    <div class="bg-neutral-800 border border-neutral-700 rounded-xl p-6 space-y-4">
      <h2 class="text-xl font-semibold">
        {{ $t('dashboard.quickActionsTitle') }}
      </h2>

      <div class="flex gap-3 flex-wrap">
        <button
            class="btn btn-primary"
            :disabled="loading"
            @click="testHello"
        >
          {{ $t('dashboard.testHello') }}
        </button>

        <button
            class="btn btn-secondary"
            :disabled="loading"
            @click="testProfile"
        >
          {{ $t('dashboard.testProfile') }}
        </button>
      </div>
    </div>

    <!-- API Response -->
    <div class="bg-neutral-800 border border-neutral-700 rounded-xl p-6">
      <div class="flex justify-between items-center mb-3">
        <h2 class="text-xl font-semibold">
          {{ $t('dashboard.lastResponseTitle') }}
        </h2>

        <button
            class="btn btn-sm"
            @click="apiResponse = null"
        >
          {{ $t('dashboard.clearResponse') }}
        </button>
      </div>

      <pre
          v-if="apiResponse"
          class="bg-neutral-900 border border-neutral-700 rounded-lg p-4 text-sm overflow-auto"
      >
{{ apiResponse }}
      </pre>

      <p v-else class="text-neutral-400 text-sm">
        No response yet.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useApi } from '~/composables/useApi'

definePageMeta({
  middleware: 'auth' as any,
  layout: 'default'
})

const authStore = useAuthStore()
const api = useApi()

const apiResponse = ref<unknown | null>(null)
const loading = ref(false)

const testHello = async () => {
  loading.value = true
  try {
    apiResponse.value = await api.hello()
  } catch (err: any) {
    apiResponse.value = { error: err?.message ?? 'Request failed' }
  } finally {
    loading.value = false
  }
}

const testProfile = async () => {
  loading.value = true
  try {
    apiResponse.value = await api.profile()
  } catch (err: any) {
    apiResponse.value = { error: err?.message ?? 'Request failed' }
  } finally {
    loading.value = false
  }
}
</script>
