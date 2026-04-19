<template>
  <div class="bg-neutral-900 border border-green-500/30 p-8 rounded-3xl max-w-sm mx-auto text-center">
    <h2 class="text-2xl font-bold mb-2">Acceso Institucional</h2>
    <p class="text-gray-400 text-sm mb-6">Usa tu cuenta de Google para sincronizar tu progreso en el ITGAM.</p>
    
    <button @click="loginWithGoogle" class="w-full flex items-center justify-center gap-3 bg-white text-black py-3 rounded-xl font-bold hover:bg-gray-200 transition">
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" class="w-5" />
      Continuar con Google
    </button>
    
    <p class="mt-4 text-xs text-gray-500">Al ingresar, aceptas los términos de la aplicación Elastic Energy.</p>
  </div>
</template>

<script setup>
const loginWithGoogle = () => {
  alert("Aquí conectarás tu API Key de Firebase para el login real.");
  // Lógica de Firebase va aquí
}
</script>