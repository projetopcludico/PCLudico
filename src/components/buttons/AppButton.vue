<script setup>
const emit = defineEmits(['click'])
const props = defineProps({
  text: {
    type: String,
    required: false,
  },
  icon: {
    type: String,
    required: false,
  },
  mode: {
    type: String,
    default: 'purple',
    validator: (value) => ['purple', 'orange', 'red', 'blue'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>
<template>
  <button
    type="button"
    class="action-control"
    :data-tone="props.mode"
    :class="[
      'min-h-[44px] w-full rounded-xl px-3 py-2 text-lg font-semibold transition-all duration-200 hover:scale-98 hover:opacity-80 active:scale-97 active:opacity-80 sm:px-4',
      props.mode === 'purple' && 'bg-purple text-slate-950 dark:bg-purple-dark',
      props.mode === 'orange' && 'bg-orange text-slate-950',
      props.mode === 'red' && 'bg-red text-slate-950',
      props.mode === 'blue' && 'bg-blue text-slate-950',
      props.disabled ? 'opacity-80 cursor-not-allowed' : 'opacity-100 cursor-pointer',
    ]"
    @click="emit('click')"
    :disabled="props.disabled"
  >
    <span v-if="props.icon" :class="props.icon" class="text-lg" aria-hidden="true"></span>
    <span v-if="props.text" class="font-sour-gummy text-base leading-tight uppercase sm:text-lg">{{
      props.text
    }}</span>
  </button>
</template>
