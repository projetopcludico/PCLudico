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
})

const emits = defineEmits(['select'])

const buttonRef = ref(null)
let ctx

const buttonStyle = computed(() => {
  if (props.name === 'discover')
    return {
      color: '#ffffff',
      backgroundColor: '#000000',
    }
  return {
    backgroundColor: props.background,
    borderColor: props.color,
  }
})

watch(
  () => props.playing,
  (isPlaying) => {
    if (
      !isPlaying ||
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
    :class="[
      'game-tile flex min-h-[44px] min-w-0 cursor-pointer items-center justify-center rounded-lg border-2 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:rounded-xl',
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
      class="w-3/5 h-3/5"
      aria-hidden="true"
      :style="{
        backgroundColor: props.color,
        mask: `url(${props.icon}) no-repeat center / contain`,
        WebkitMask: `url(${props.icon}) no-repeat center / contain`,
      }"
    ></div>
    <span
      v-else-if="props.icon"
      :class="[props.icon, 'tile-icon']"
      :style="{ color: props.color }"
      aria-hidden="true"
    ></span>
    <div
      v-else
      class="tile-number font-bold tabular-nums"
      :style="{
        color: props.color,
        '--digit-count': String(props.number ?? '').length || 1,
      }"
    >
      {{ props.number }}
    </div>
  </button>
</template>

<style scoped>
.game-tile {
  container-type: inline-size;
  height: clamp(44px, 11vw, 5.75rem);
}

.tile-icon {
  display: inline-block;
  font-size: min(64cqi, 3.25rem);
  line-height: 1;
}

.tile-number {
  font-size: min(1.65rem, 151cqi / var(--digit-count));
  line-height: 1.1;
}
</style>
