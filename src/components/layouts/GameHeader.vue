<script setup>
import { useRouter } from 'vue-router'
import { useAudioStore } from '@/stores/sounds'
import AccessibilityMenu from '@/components/layouts/AccessibilityMenu.vue'
const router = useRouter()
const audioStore = useAudioStore()

const emits = defineEmits(['openAccessibility'])

const props = defineProps({
  time: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <header class="game-header relative grid items-center gap-2 text-xl sm:text-2xl">
    <button
      type="button"
      class="icon-control justify-self-start"
      aria-label="Voltar ao Início"
      @click="router.push({ name: 'home-view' })"
    >
      <span class="mdi mdi-home text-xl sm:text-2xl" aria-hidden="true"></span>
    </button>
    <p
      role="timer"
      aria-label="Tempo restante"
      class="whitespace-nowrap justify-self-center rounded-xl bg-black/40 px-2 py-2 font-semibold tabular-nums sm:px-5 contrast:bg-surface contrast:text-ink contrast:ring-1 contrast:ring-edge"
    >
      {{ props.time }}
    </p>
    <div class="flex items-center gap-1 justify-self-end">
      <button
        type="button"
        class="icon-control"
        aria-label="Silenciar música de fundo"
        :aria-pressed="audioStore.muted"
        @click="audioStore.toggleBgmVolume"
      >
        <span
          :class="audioStore.muted ? 'mdi mdi-volume-off' : 'mdi mdi-volume-high'"
          class="text-xl sm:text-2xl"
          aria-hidden="true"
        ></span>
      </button>
      <AccessibilityMenu @toggle="$event.target.open && emits('openAccessibility')" />
    </div>
  </header>
</template>

<style scoped>
.game-header {
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
}

@media (max-width: 39.999rem) {
  :global(html[data-enlarged-text] .game-header) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  :global(html[data-enlarged-text] .game-header [role='timer']) {
    grid-area: 2 / 1 / auto / -1;
  }
}

@media (max-width: 22rem) {
  .game-header {
    column-gap: 4px;
  }

  [role='timer'] {
    padding-inline: 4px;
  }
}
</style>
