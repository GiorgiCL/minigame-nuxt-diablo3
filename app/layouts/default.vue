<template>
  <div class="min-h-screen bg-neutral-900 text-white">
    <nav class="bg-neutral-950/60 border-b border-orange-500/60 backdrop-blur">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex justify-between items-center h-16">
          <NuxtLink to="/" class="text-2xl font-bold text-orange-500">
            🎮 {{ $t('nav.title') }}
          </NuxtLink>

          <div class="flex items-center gap-3">
            <!-- Language Selector -->
            <USelect
                v-model="selectedLocale"
                :items="localeItems"
                size="xs"
                class="w-28"
            />

            <!-- Auth Navigation -->
            <template v-if="authStore.isAuthenticated">
              <NuxtLink to="/dashboard" class="px-3 py-2 rounded text-sm text-neutral-300 hover:text-orange-400 hover:bg-neutral-800/60 transition">
                {{ $t('nav.dashboard') }}
              </NuxtLink>
              <NuxtLink to="/diablo3" class="px-3 py-2 rounded text-sm text-neutral-300 hover:text-orange-400 hover:bg-neutral-800/60 transition">
                {{ $t('nav.diablo3') }}
              </NuxtLink>
              <NuxtLink to="/game" class="px-3 py-2 rounded text-sm text-neutral-300 hover:text-orange-400 hover:bg-neutral-800/60 transition">
                {{ $t('nav.minigame') }}
              </NuxtLink>
              <span class="text-sm text-neutral-300">
                {{ authStore.user?.first_name }}
              </span>
              <UButton size="sm" color="neutral" variant="solid" @click="authStore.logout()">
                {{ $t('nav.logout') }}
              </UButton>
            </template>

            <template v-else>
              <NuxtLink to="/login" class="px-3 py-2 rounded text-sm text-neutral-300 hover:text-orange-400 hover:bg-neutral-800/60 transition">
                {{ $t('nav.login') }}
              </NuxtLink>
              <NuxtLink to="/register" class="px-3 py-2 rounded text-sm text-neutral-300 hover:text-orange-400 hover:bg-neutral-800/60 transition">
                {{ $t('nav.register') }}
              </NuxtLink>
              <NuxtLink to="/game" class="px-3 py-2 rounded text-sm text-neutral-300 hover:text-orange-400 hover:bg-neutral-800/60 transition">
                {{ $t('nav.minigame') }}
              </NuxtLink>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 px-4">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import type { SelectItem } from '@nuxt/ui'
import { useAuthStore } from '~/stores/auth'

type LocaleCode = 'en' | 'lt'

const authStore = useAuthStore()
const { locale } = useI18n()

const localeItems: SelectItem[] = [
  { label: 'English', value: 'en' },
  { label: 'Lietuvių', value: 'lt' }
]

const selectedLocale = computed<LocaleCode>({
  get: () => (locale.value as LocaleCode) || 'en',
  set: (val) => {
    locale.value = val
  }
})

onMounted(async () => {
  await authStore.checkAuth()
})
</script>
