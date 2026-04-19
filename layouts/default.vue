<template>
  <div class="min-h-screen bg-black text-white font-sans selection:bg-green-500/30">
    <nav class="p-5 border-b border-green-900/50 bg-black/80 backdrop-blur-md sticky top-0 z-50">
      <div class="container mx-auto flex justify-between items-center">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center font-bold text-black">IT</div>
          <span class="font-bold tracking-tighter text-xl">TECNM <span class="text-green-500">GUSTAVO A. MADERO</span></span>
        </div>
        <div class="hidden md:flex gap-6 text-xs uppercase tracking-widest text-gray-400">
          <span class="hover:text-green-400 cursor-pointer transition">Módulos</span>
          <span class="hover:text-green-400 cursor-pointer transition">Gamificación</span>
        </div>
      </div>
    </nav>

    <slot />

    <footer class="p-10 border-t border-green-900/30 mt-20 bg-neutral-950 text-center">
      <p class="text-gray-500 text-sm italic">"Orgullo y Excelencia Tecnológica"</p>
      <p class="text-xs text-gray-600 mt-2">© 2026 Instituto Tecnológico de la Gustavo A. Madero</p>
    </footer>
  </div>
</template>