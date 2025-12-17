import { defineStore } from 'pinia'

interface User {
    id?: string | number
    first_name?: string
    last_name?: string
    email?: string
    role?: string
}

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as User | null,
        isAuthenticated: false,
        loading: false,
        error: null as string | null
    }),

    actions: {
        async checkAuth() {
            try {
                this.loading = true
                const user = await $fetch<User>('/api/v1/auth/me', { credentials: 'include' })
                this.user = user
                this.isAuthenticated = true
            } catch {
                this.user = null
                this.isAuthenticated = false
            } finally {
                this.loading = false
            }
        },

        async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
            try {
                this.loading = true
                this.error = null

                await new Promise(resolve => setTimeout(resolve, 500))

                this.user = {
                    id: 1,
                    first_name: 'Test',
                    last_name: 'User',
                    email,
                    role: 'user'
                }

                this.isAuthenticated = true
                return { success: true }
            } catch {
                this.error = 'Login failed'
                this.isAuthenticated = false
                return { success: false, error: 'Login failed' }
            } finally {
                this.loading = false
            }
        },

        async register(payload: { first_name: string; last_name: string; email: string; password: string }): Promise<{ success: boolean; error?: string }> {
            try {
                this.loading = true
                this.error = null

                await new Promise(resolve => setTimeout(resolve, 500))

                this.user = {
                    id: 2,
                    first_name: payload.first_name,
                    last_name: payload.last_name,
                    email: payload.email,
                    role: 'user'
                }

                this.isAuthenticated = true
                return { success: true }
            } catch {
                this.error = 'Registration failed'
                this.isAuthenticated = false
                return { success: false, error: 'Registration failed' }
            } finally {
                this.loading = false
            }
        },

        async logout() {
            try {
                await $fetch('/api/v1/auth/logout', {
                    method: 'POST',
                    credentials: 'include'
                })
            } catch {
            } finally {
                this.user = null
                this.isAuthenticated = false
                await navigateTo('/login')
            }
        }
    }
})
