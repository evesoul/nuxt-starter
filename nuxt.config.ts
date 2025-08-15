// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@vueuse/nuxt'
  ],
  css: ['@/assets/styles/main.css'],
  experimental: {
    typedPages: true
  },
  fonts: {
    provider: 'bunny'
  },
  i18n: {
    langDir: '../locales',
    defaultLocale: 'zh',
    strategy: 'no_prefix',
    locales: [
      { code: 'en', file: 'en-US.json', name: 'English' },
      { code: 'zh', file: 'zh-CN.json', name: '中文' }
    ],
    experimental: {
      typedPages: true
    }
  }
})
