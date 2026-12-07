<script setup>
import { modeLabel } from '@/utils/modeLabel'

const props = defineProps({
  mode: {
    type: String,
    required: true,
    validator: (value) => ['forms', 'numbers', 'sounds'].includes(value),
  },
  difficulty: {
    type: String,
    required: true,
  },
  phase: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
})

const headingColors = {
  forms: 'text-orange',
  numbers: 'text-blue',
  sounds: 'text-red',
}
</script>

<template>
  <aside class="game-panel grid min-w-0 gap-4 rounded-2xl p-4 sm:p-5">
    <div>
      <h1
        :class="[
          'mb-2 font-sour-gummy text-2xl font-semibold contrast:text-accent',
          headingColors[props.mode],
        ]"
      >
        Jogo de {{ modeLabel(props.mode) }}
      </h1>
      <p>Dificuldade: {{ props.difficulty }}</p>
      <p>Fase: {{ props.phase }} / 3</p>
    </div>
    <div class="border-t border-white/25 pt-4 contrast:border-edge">
      <h2 class="mb-2 font-sour-gummy text-xl font-semibold">Como jogar</h2>
      <p class="text-sm leading-relaxed contrast:text-muted">{{ props.text }}</p>
    </div>
  </aside>
</template>
