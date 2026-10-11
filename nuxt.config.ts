// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/supabase'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      //@ts-ignore
      supabaseUrl: process.env.SUPABASE_URL || 'http://localhost:8000',
      //@ts-ignore
      supabaseKey: process.env.SUPABASE_KEY || '',
    }
  }
})
