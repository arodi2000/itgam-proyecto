export default defineNuxtRouteMiddleware((to, from) => {
  const isLogged = false // Aquí conectarás la lógica real
  if (!isLogged && to.path !== '/login') {
    return navigateTo('/login')
  }
})