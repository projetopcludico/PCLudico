<script setup>
import LogoText from '@/components/decorators/LogoText.vue'
import AccessibilityMenu from '@/components/layouts/AccessibilityMenu.vue'
import { useAppearanceStore } from '@/stores/appearance'

const appearance = useAppearanceStore()
</script>
<template>
  <header
    class="relative mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-between gap-2 bg-white px-3 py-3 text-slate-900 sm:px-6 xl:px-12 dark:bg-slate-900 dark:text-white contrast:bg-canvas contrast:text-ink"
  >
    <LogoText text="MOSAICO" />
    <ul class="flex items-center gap-1 text-xl sm:gap-2 sm:text-2xl">
      <li>
        <AccessibilityMenu />
      </li>
      <li>
        <button
          type="button"
          class="icon-control"
          aria-label="Tema escuro"
          :aria-pressed="appearance.isDark"
          @click="appearance.isDark = !appearance.isDark"
        >
          <span
            :class="appearance.isDark ? 'mdi mdi-white-balance-sunny' : 'mdi mdi-weather-night'"
            class="text-xl sm:text-2xl"
            aria-hidden="true"
          ></span>
        </button>
      </li>
    </ul>
  </header>
</template>
