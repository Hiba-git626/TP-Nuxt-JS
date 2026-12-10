export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  runtimeConfig: {
    public: {
      fakeStoreApi: 'https://fakestoreapi.com',
    },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about', '/products'],
    },
  },
  app: {
    head: {
      title: 'Sora — Trouve ta prochaine pièce',
      meta: [
        { name: 'description', content: 'Une sélection de pièces du quotidien, avec les détails et prix du catalogue Fake Store API.' },
        { name: 'theme-color', content: '#f6f4ee' },
      ],
    },
  },
})
