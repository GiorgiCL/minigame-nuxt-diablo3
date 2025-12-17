export default defineNuxtConfig({
    srcDir: 'app/',
    compatibilityDate: '2024-04-03',
    devtools: { enabled: true },

    modules: [
        '@nuxt/ui',
        '@nuxtjs/i18n',
        '@pinia/nuxt'
    ],

    css: ['~/assets/css/main.css'],

    runtimeConfig: {
        public: {
            apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8080'
        }
    },

    i18n: {
        vueI18n: './i18n.config.ts',  // This path is relative to srcDir (app folder)
        locales: ['en', 'lt'],
        defaultLocale: 'en',
        strategy: 'no_prefix',
        detectBrowserLanguage: false  // Add this to disable warning
    },

    colorMode: {
        preference: 'dark'
    }
})