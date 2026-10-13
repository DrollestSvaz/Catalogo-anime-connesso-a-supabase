export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  css: ['~/assets/global.css'],
  modules: ['@nuxtjs/supabase', '@vite-pwa/nuxt'],

  supabase: {
    redirect: false,
    types: '~~/types/database.types.ts', // ~~ = radice del progetto
  },

  nitro: {
    preset: 'cloudflare_module',
  },

  // ...app.head e pwa come nella versione completa
})