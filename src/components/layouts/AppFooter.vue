<script setup>
import LogoText from '../decorators/LogoText.vue'
const links = [
  {
    title: 'Início',
    value: '/',
  },
]

const realizcao = [
  {
    src: '/imgs/logo-ifc.svg',
    class: 'w-50 dark:hidden contrast:hidden',
    alt: 'Logo IFC - Campus Araquari',
    link: 'https://araquari.ifc.edu.br/',
  },
  {
    src: '/imgs/logo-ifc-dark.svg',
    class: 'w-50 hidden dark:block contrast:block',
    alt: 'Logo IFC - Campus Araquari',
    link: 'https://araquari.ifc.edu.br/',
  },
  {
    src: '/imgs/logo-fabrica.svg',
    class: 'w-25 dark:hidden contrast:hidden',
    alt: 'Logo Fábrica de Software',
    link: 'https://fabricadesoftware.ifc.edu.br/',
  },
  {
    src: '/imgs/logo-fabrica-dark.svg',
    class: 'w-25 hidden dark:block contrast:block',
    alt: 'Logo Fábrica de Software',
    link: 'https://fabricadesoftware.ifc.edu.br/',
  },
]
</script>
<template>
  <footer
    class="mx-auto flex max-w-[92rem] flex-col gap-6 bg-white px-3 py-6 text-slate-900 sm:px-6 md:flex-row md:justify-between xl:px-12 dark:bg-slate-900 dark:text-white contrast:border-t contrast:border-edge contrast:bg-canvas contrast:text-ink"
  >
    <div class="flex flex-col items-center gap-2 md:items-start">
      <LogoText text="MOSAICO" />
      <nav class="w-full flex justify-center gap-10 md:flex-col md:gap-2">
        <RouterLink
          v-for="(link, index) in links"
          :to="link.value"
          :key="index"
          class="inline-flex min-h-[44px] items-center justify-center rounded-lg p-2 text-center text-lg font-semibold transition-colors hover:bg-slate-900/20 md:w-fit dark:hover:bg-white/20 contrast:underline contrast:hover:bg-surface"
        >
          {{ link.title }}
        </RouterLink>
      </nav>
    </div>
    <div class="flex min-w-0 flex-col items-center gap-3 md:items-start">
      <h2 class="font-semibold">Realização:</h2>
      <ul class="flex flex-wrap items-center justify-center gap-4 md:justify-start">
        <li v-for="(link, index) in realizcao" :key="index" :class="link.class" class="max-w-full">
          <a :href="link.link" class="flex min-h-[44px] items-center">
            <img class="max-h-16 w-full object-contain" :src="link.src" :alt="link.alt" />
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>
