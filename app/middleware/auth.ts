import { useAuthStore } from '~/stores/auth'
import type { NavigationGuard } from 'vue-router'

export default defineNuxtRouteMiddleware((to, from): ReturnType<NavigationGuard> => {
    const authStore = useAuthStore()

    if (!authStore.isAuthenticated) {
        return navigateTo('/login') as any
    }
})