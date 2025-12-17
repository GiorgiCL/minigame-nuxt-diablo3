<template>
  <div class="max-w-5xl mx-auto space-y-8">
    <h1 class="text-3xl font-bold text-orange-500">
      {{ $t('diablo3.title') }}
    </h1>

    <div class="bg-neutral-800 border border-neutral-700 rounded-xl p-6 space-y-4">
      <h2 class="text-xl font-semibold">
        {{ $t('diablo3.apiActionsTitle') }}
      </h2>

      <div class="flex flex-wrap gap-3">
        <button class="btn btn-primary" :disabled="loading" @click="testToken">
          {{ $t('diablo3.testToken') }}
        </button>

        <button class="btn btn-secondary" :disabled="loading" @click="getProfile">
          {{ $t('diablo3.getProfile') }}
        </button>

        <button class="btn btn-secondary" :disabled="loading" @click="getActs">
          {{ $t('diablo3.getActs') }}
        </button>
      </div>

      <div class="flex items-center gap-3 flex-wrap">
        <input
            v-model.number="actId"
            type="number"
            min="1"
            max="5"
            class="form-input w-32"
            :placeholder="$t('diablo3.actIdPlaceholder')"
        />
        <button class="btn btn-secondary" :disabled="loading" @click="getSpecificAct">
          {{ $t('diablo3.getActButton') }}
        </button>
      </div>

      <div class="flex items-center gap-3 flex-wrap">
        <input
            v-model="itemSlug"
            type="text"
            class="form-input w-full md:w-96"
            :placeholder="$t('diablo3.itemPlaceholder')"
        />
        <button class="btn btn-secondary" :disabled="loading" @click="getItem">
          {{ $t('diablo3.getItemButton') }}
        </button>
      </div>

      <p class="text-sm text-neutral-400">
        {{ $t('diablo3.itemExample') }}
      </p>
    </div>

    <div class="bg-neutral-800 border border-neutral-700 rounded-xl p-6">
      <div class="flex justify-between items-center mb-3">
        <h2 class="text-xl font-semibold">
          {{ $t('diablo3.responseTitle') }}
        </h2>

        <button class="btn btn-sm" @click="clearResponse">
          {{ $t('diablo3.clear') }}
        </button>
      </div>

      <div v-if="loading" class="text-neutral-400">
        {{ $t('diablo3.loading') }}
      </div>

      <pre
          v-else-if="response"
          class="bg-neutral-900 border border-neutral-700 rounded-lg p-4 text-sm overflow-auto"
      >
{{ response }}
      </pre>

      <p v-else class="text-neutral-400 text-sm">
        {{ $t('diablo3.noResponse') }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useApi } from '~/composables/useApi'

definePageMeta({
  middleware: 'auth' as any,
  layout: 'default'
})

type ApiViewResponse =
    | { error: false; data: unknown; timestamp: string; action: string; status?: number }
    | { error: true; message: string; timestamp: string; action: string; status?: number }

const api = useApi()

const response = ref<ApiViewResponse | null>(null)
const loading = ref(false)
const actId = ref(1)
const itemSlug = ref('corrupted-ashbringer-Unique_Sword_2H_104_x1')

const makeApiCall = async (apiFunction: () => Promise<unknown>, actionName: string) => {
  loading.value = true
  try {
    const result = await apiFunction()
    response.value = {
      error: false,
      data: result,
      timestamp: new Date().toISOString(),
      action: actionName,
      status: 200
    }
  } catch (err: any) {
    response.value = {
      error: true,
      message: err?.data?.message || err?.message || 'Unknown error',
      timestamp: new Date().toISOString(),
      action: actionName,
      status: err?.response?.status
    }
  } finally {
    loading.value = false
  }
}

const clearResponse = () => {
  response.value = null
}

const testToken = () => makeApiCall(() => api.d3.testToken(), 'Test Token')
const getProfile = () => makeApiCall(() => api.d3.getProfile(), 'Get Profile')
const getActs = () => makeApiCall(() => api.d3.getActs(), 'Get Acts')
const getSpecificAct = () =>
    makeApiCall(() => api.d3.getAct(actId.value), `Get Act ${actId.value}`)
const getItem = () =>
    makeApiCall(() => api.d3.getItem(itemSlug.value), `Get Item: ${itemSlug.value}`)
</script>
