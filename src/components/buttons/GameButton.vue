<script setup>
import { computed, ref, watch, onUnmounted } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  name: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: '',
  },
  svg: {
    type: Boolean,
    default: false,
  },
  number: {
    type: Number,
    default: undefined,
  },
  color: {
    type: String,
    default: '',
  },
  background: {
    type: String,
    default: '',
  },
  selected: {
    type: Boolean,
    default: false,
  },
  playing: {
    type: Boolean,
    default: false,
  },
  animatePlaying: {
    type: Boolean,
    default: true,
  },
  feedback: {
    type: String,
    default: undefined,
  },
})

const emits = defineEmits(['select'])

const buttonRef = ref(null)
let ctx

const buttonStyle = computed(() => {
  if (props.name === 'discover')
    return {
      '--tile-default-bg': '#000000',
    }
  return {
    '--tile-default-bg': props.background,
    '--tile-default-border': props.color,
    '--tile-default-fg': props.color,
  }
})

watch(
  () => props.playing,
  (isPlaying) => {
    if (
      !isPlaying ||
      !props.animatePlaying ||
      !buttonRef.value ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    ctx?.revert()
    ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.to(buttonRef.value, {
        y: -40,
        scale: 1.08,
        duration: 0.2,
        ease: 'power2.out',
      })
      tl.to(buttonRef.value, {
        y: 0,
        scale: 1,
        duration: 0.35,
        ease: 'bounce.out',
      })
    })
  },
)

onUnmounted(() => ctx?.revert())
</script>

<template>
  <button
    ref="buttonRef"
    type="button"
    :style="buttonStyle"
    :data-feedback="props.feedback"
    :data-number="props.number !== undefined ? '' : undefined"
    :data-playing="props.playing ? '' : undefined"
    :class="[
      'game-tile relative flex min-h-[44px] min-w-0 cursor-pointer items-center justify-center rounded-lg border-2 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:rounded-xl',
      props.selected && 'outline-2 outline-offset-1 outline-white motion-safe:animate-highlight',
      props.name === 'discover' && 'border-dashed border-white/80',
      props.playing && 'outline-2 outline-offset-1 outline-white',
    ]"
    @click="emits('select', $event)"
  >
    <span
      v-if="props.icon && props.name === 'discover'"
      :class="[props.icon, 'tile-icon']"
      aria-hidden="true"
    ></span>
    <div
      v-else-if="props.icon && props.svg"
      class="tile-symbol w-3/5 h-3/5"
      aria-hidden="true"
      :style="{
        mask: `url(${props.icon}) no-repeat center / contain`,
        WebkitMask: `url(${props.icon}) no-repeat center / contain`,
      }"
    ></div>
    <span
      v-else-if="props.icon"
      :class="[props.icon, 'tile-icon tile-content']"
      aria-hidden="true"
    ></span>
    <div
      v-else
      class="tile-number tile-content font-bold tabular-nums"
      :style="{
        '--digit-count': String(props.number ?? '').length || 1,
      }"
    >
      {{ props.number }}
    </div>
    <span
      v-if="props.feedback || props.playing || props.selected"
      aria-hidden="true"
      class="tile-state pointer-events-none absolute end-0 top-0 z-10 hidden size-5 translate-x-1/4 -translate-y-1/4 place-items-center rounded-full text-sm leading-none contrast:grid"
      :class="
        props.feedback === 'error'
          ? 'mdi mdi-close'
          : props.playing && !props.feedback
            ? 'mdi mdi-volume-high'
            : props.feedback === 'correct'
              ? 'mdi mdi-check'
              : 'mdi mdi-check-circle-outline'
      "
    ></span>
  </button>
</template>

<style scoped>
.game-tile {
  container-type: inline-size;
  height: clamp(44px, 11vw, 5.75rem);
  background-color: var(--tile-bg, var(--tile-default-bg));
}

.game-tile[data-number] {
  min-height: calc(1.82rem * var(--font-scale, 1));
}

.game-tile:not([data-gap]) {
  border-color: var(--tile-border, var(--tile-default-border));
}

.game-tile[data-feedback] {
  box-shadow: 0 0 20px var(--feedback-spread, 0px)
    color-mix(in srgb, var(--feedback-color) calc(var(--feedback-opacity, 0) * 100%), transparent);
}

.game-tile[data-feedback='correct'] {
  --feedback-color: #4ade80;
}

.game-tile[data-feedback='error'] {
  --feedback-color: #f00;
}

.tile-symbol {
  background-color: var(--tile-fg, var(--tile-default-fg));
}

.tile-content {
  color: var(--tile-fg, var(--tile-default-fg));
}

.tile-icon {
  display: inline-block;
  font-size: min(64cqi, 3.25rem);
  line-height: 1;
}

.tile-number {
  font-size: min(calc(1.65rem * var(--font-scale, 1)), 151cqi / var(--digit-count));
  line-height: 1.1;
}
</style>
