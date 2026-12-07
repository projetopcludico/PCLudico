<script setup>
const emits = defineEmits(['select'])
const props = defineProps({
  selected: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  color: {
    type: String,
    default: 'purple',
    validator: (value) => ['purple', 'red', 'orange'].includes(value),
  },
  text: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: false,
  },
})
</script>
<template>
  <button
    type="button"
    class="selection-control"
    :data-tone="props.color"
    :class="[
      'flex min-h-[44px] w-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg border-2 px-1 py-2 text-center text-sm font-semibold wrap-anywhere transition-all duration-200 lg:text-base',
      props.disabled
        ? 'opacity-50 cursor-not-allowed'
        : 'cursor-pointer hover:scale-98 active:scale-98',
      !props.disabled && {
        'border-purple bg-purple text-slate-950 dark:border-purple-dark dark:bg-purple-dark':
          props.color === 'purple' && props.selected,
        'border-purple text-purple-800 dark:border-purple-dark dark:text-purple':
          props.color === 'purple' && !props.selected,
      },
      !props.disabled && {
        'border-red bg-red text-slate-950': props.color === 'red' && props.selected,
        'border-red text-red-800 dark:text-red': props.color === 'red' && !props.selected,
      },
      !props.disabled && {
        'border-orange bg-orange text-slate-950': props.color === 'orange' && props.selected,
        'border-orange text-amber-900 dark:text-orange':
          props.color === 'orange' && !props.selected,
      },
    ]"
    :disabled="props.disabled"
    :aria-pressed="props.selected"
    @click="!props.disabled && emits('select')"
  >
    <span
      v-if="props.disabled"
      class="mdi mdi-lock text-2xl leading-none"
      aria-hidden="true"
    ></span>
    <span
      v-else-if="props.icon"
      :class="['text-2xl leading-none', props.icon]"
      aria-hidden="true"
    ></span>
    <span class="selection-label">{{ props.text }}</span>
  </button>
</template>
