<script setup>
import { ref, useId } from 'vue'
import { useAppearanceStore } from '@/stores/appearance'

const appearance = useAppearanceStore()
const descriptionId = useId()
const menu = ref(null)
const trigger = ref(null)

function closeMenu() {
  menu.value.open = false
  trigger.value.focus()
}
</script>

<template>
  <details ref="menu" @keydown.esc.stop="closeMenu">
    <summary
      ref="trigger"
      class="icon-control list-none [&::-webkit-details-marker]:hidden"
      aria-label="Abrir configurações"
    >
      <span class="mdi mdi-cog text-xl sm:text-2xl" aria-hidden="true"></span>
    </summary>
    <div
      class="absolute end-2 top-full z-20 mt-2 grid max-h-[55dvh] w-[min(19rem,calc(100%-16px))] gap-2 overflow-y-auto rounded-xl bg-white p-3 text-base text-slate-900 shadow-lg dark:bg-slate-800 dark:text-white contrast:bg-surface contrast:text-ink contrast:ring-2 contrast:ring-edge"
    >
      <div class="grid gap-2">
        <span class="font-semibold">Tamanho do texto</span>
        <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <button
            type="button"
            class="icon-control disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Diminuir texto"
            :disabled="appearance.fontScale === 100"
            @click="appearance.changeFontScale(-1)"
          >
            A−
          </button>
          <output aria-label="Tamanho atual" class="text-center font-semibold tabular-nums">
            {{ appearance.fontScale }}%
          </output>
          <button
            type="button"
            class="icon-control disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Aumentar texto"
            :disabled="appearance.fontScale === 200"
            @click="appearance.changeFontScale(1)"
          >
            A+
          </button>
        </div>
        <button
          type="button"
          class="icon-control text-sm underline disabled:cursor-not-allowed disabled:opacity-60"
          :disabled="appearance.fontScale === 100"
          @click="appearance.resetFontScale"
        >
          Restaurar tamanho padrão
        </button>
      </div>
      <button
        type="button"
        role="switch"
        :aria-checked="appearance.highContrast"
        :aria-describedby="descriptionId"
        class="icon-control justify-between gap-2 border-2 border-current text-start leading-tight font-semibold"
        @click="appearance.highContrast = !appearance.highContrast"
      >
        Alto contraste
        <span
          :class="
            appearance.highContrast ? 'mdi mdi-toggle-switch' : 'mdi mdi-toggle-switch-off-outline'
          "
          class="shrink-0 text-3xl"
          aria-hidden="true"
        ></span>
      </button>
      <p :id="descriptionId" class="text-sm contrast:text-muted">
        Aumenta o contraste entre textos, cores e elementos da interface para facilitar a
        visualização.
      </p>
    </div>
  </details>
</template>

<style scoped>
summary {
  display: flex;
}
</style>
