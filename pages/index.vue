<template>
  <main class="container mx-auto px-6 py-12">
    <header class="mb-16">
      <h1 class="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-white to-green-500 bg-clip-text text-transparent">
        BIENVENIDO
      </h1>
      <p class="text-gray-400 text-lg max-w-2xl">
        Aplicación Multiplataforma para la Gestión de Contenidos y Gamificación. 
        Desarrollado para el entorno educativo del <span class="text-green-500 font-bold">ITGAM</span>.
      </p>
    </header>

    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      <div class="group p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-green-500/50 transition-all">
        <div class="text-green-500 mb-4 text-2xl">🏆</div>
        <h3 class="text-xl font-bold mb-3">Gamificación</h3>
        <p class="text-gray-500 text-sm mb-6">Niveles, logros y recompensas sincronizados en tiempo real.</p>
        <div class="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
          <div class="h-full bg-green-500 w-1/3 group-hover:w-full transition-all duration-700"></div>
        </div>
      </div>

      <div class="group p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-blue-500/50 transition-all">
        <div class="text-blue-500 mb-4 text-2xl">🎬</div>
        <h3 class="text-xl font-bold mb-3">Gestión de Medios</h3>
        <p class="text-gray-500 text-sm mb-6">Optimización de audios y videos para dispositivos de gama baja.</p>
        <button class="w-full py-3 bg-blue-600/10 text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition">Acceder</button>
      </div>

      <div class="group p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-purple-500/50 transition-all">
        <div class="text-purple-500 mb-4 text-2xl">♿</div>
        <h3 class="text-xl font-bold mb-3">Accesibilidad</h3>
        <p class="text-gray-500 text-sm mb-6">Subtítulos y apoyos visuales integrados bajo principios UX/UI.</p>
        <div class="flex gap-2">
          <span class="w-2 h-2 rounded-full bg-purple-500 animate-ping"></span>
          <span class="text-[10px] text-purple-400 uppercase font-black">Activo</span>
        </div>
      </div>
      <section class="mb-12 p-6 bg-gradient-to-br from-green-900/20 to-black border border-green-500/20 rounded-3xl">
  <div class="flex flex-wrap justify-between items-center gap-4">
    <div>
      <h3 class="text-xl font-bold">Tu Estatus Actual</h3>
      <p class="text-green-400 text-sm">Racha actual: 🔥 5 días</p>
    </div>
    <div class="flex gap-4">
      <div class="text-center">
        <p class="text-xs text-gray-400 uppercase">Nivel</p>
        <p class="text-2xl font-black">04</p>
      </div>
      <div class="text-center border-l border-white/10 pl-4">
        <p class="text-xs text-gray-400 uppercase">XP Total</p>
        <p class="text-2xl font-black text-green-500">1,250</p>
      </div>
    </div>
  </div>
  
  <div class="mt-6">
    <div class="flex justify-between text-[10px] mb-1 uppercase tracking-widest text-gray-400">
      <span>Progreso de Nivel</span>
      <span>75% para Nivel 05</span>
    </div>
    <div class="w-full bg-white/5 h-3 rounded-full">
      <div class="bg-green-500 h-full w-[75%] shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
    </div>
  </div>
</section>
<section class="mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center border-t border-white/5 pt-16">
  <div>
    <h2 class="text-3xl font-bold mb-6">Sobre Elastic Energy</h2>
    <p class="text-gray-400 leading-relaxed mb-4">
      Esta plataforma es una solución multiplataforma diseñada para modernizar el aprendizaje técnico. 
      Utilizamos **arquitectura cliente-servidor** para permitir que estudiantes del ITGAM accedan a 
      recursos multimedia de forma ligera y eficiente.
    </p>
    <ul class="space-y-3 text-sm text-gray-300">
      <li class="flex items-center gap-2">✅ Sincronización offline/online</li>
      <li class="flex items-center gap-2">✅ Optimización para gama media-baja</li>
      <li class="flex items-center gap-2">✅ Reconocimiento de voz integrado</li>
    </ul>
  </div>
  <div class="bg-green-500/5 aspect-video rounded-3xl border border-green-500/20 flex items-center justify-center">
    <span class="text-green-500 italic">[ Espacio para Video Demo o Imagen del ITGAM ]</span>
  </div>
</section>

    </section>
  </main>
</template>