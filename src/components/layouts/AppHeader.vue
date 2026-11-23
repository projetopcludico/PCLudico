<script setup>
import { onMounted, ref } from 'vue'
import LogoText from '@/components/decorators/LogoText.vue'
import FontSizeMenu from '@/components/layouts/FontSizeMenu.vue'
const isDark = ref(false)

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')

  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }

  document.documentElement.classList.toggle('dark', isDark.value)
})
</script>
<template>
  <header
    class="mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-between gap-2 bg-white px-3 py-3 text-slate-900 sm:px-6 xl:px-12 dark:bg-slate-900 dark:text-white"
  >
    <LogoText text="MOSAICO" />
    <ul class="flex items-center gap-1 text-xl sm:gap-2 sm:text-2xl">
      <li>
        <FontSizeMenu icon="mdi mdi-human" />
      </li>
      <li>
        <button
          type="button"
          class="icon-control"
          aria-label="Tema escuro"
          :aria-pressed="isDark"
          @click="toggleTheme"
        >
          <span
            :class="isDark ? 'mdi mdi-white-balance-sunny' : 'mdi mdi-weather-night'"
            aria-hidden="true"
          ></span>
        </button>
      </li>
    </ul>
  </header>
</template>
