<script setup>
import { useRouter } from 'vue-router'
import { useAudioStore } from '@/stores/sounds'
import FontSizeMenu from '@/components/layouts/FontSizeMenu.vue'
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
  <header class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 text-xl sm:text-2xl">
    <button
      type="button"
      class="icon-control"
      aria-label="Voltar ao Início"
      @click="router.push({ name: 'home-view' })"
    >
      <span class="mdi mdi-home" aria-hidden="true"></span>
    </button>
    <p
      role="timer"
      aria-label="Tempo restante"
      class="justify-self-center rounded-xl bg-black/40 px-2 py-2 font-semibold tabular-nums sm:px-5"
    >
      {{ props.time }}
    </p>
    <div class="flex items-center gap-1">
      <button
        type="button"
        class="icon-control"
        aria-label="Silenciar música de fundo"
        :aria-pressed="audioStore.muted"
        @click="audioStore.toggleBgmVolume"
      >
        <span
          :class="audioStore.muted ? 'mdi mdi-volume-off' : 'mdi mdi-volume-high'"
          aria-hidden="true"
        ></span>
      </button>
      <FontSizeMenu icon="mdi mdi-cog" @toggle="$event.target.open && emits('openAccessibility')" />
    </div>
  </header>
</template>
