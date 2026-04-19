export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/main.css'], // <--- Agrega esta línea
  app: {
    head: {
      title: 'ITGAM - Desarrollo Multiplataforma',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})  