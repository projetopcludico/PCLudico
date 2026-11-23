<script setup>
import { useFontSize } from '@/composables/useFontSize'

defineProps({
  icon: {
    type: String,
    required: true,
  },
})

const { increment, decrement } = useFontSize()
</script>

<template>
  <details class="relative z-20">
    <summary
      class="icon-control list-none [&::-webkit-details-marker]:hidden"
      aria-label="Tamanho do texto"
    >
      <span :class="icon" aria-hidden="true"></span>
    </summary>
    <div
      class="absolute end-0 top-full mt-2 flex gap-2 rounded-xl bg-white p-2 text-slate-900 shadow-lg dark:bg-slate-800 dark:text-white"
    >
      <button type="button" class="icon-control" aria-label="Diminuir texto" @click="decrement">
        A−
      </button>
      <button type="button" class="icon-control" aria-label="Aumentar texto" @click="increment">
        A+
      </button>
    </div>
  </details>
</template>
