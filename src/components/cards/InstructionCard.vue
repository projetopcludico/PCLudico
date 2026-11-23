<script setup>
const props = defineProps({
  step: {
    type: String,
    required: false,
  },
  color: {
    type: String,
    required: true,
    default: 'purple',
    validator: (value) => ['purple', 'red', 'orange'].includes(value),
  },
})
</script>

<template>
  <div
    :class="[
      'flex items-center gap-3 rounded-2xl border-2 p-2 pr-3 sm:gap-4 sm:rounded-3xl',
      props.color == 'purple' && 'border-light-purple',
      props.color == 'red' && 'border-light-red',
      props.color == 'orange' && 'border-orange',
    ]"
  >
    <div
      :class="[
        'grid size-10 shrink-0 place-items-center rounded-full text-xl font-bold sm:size-13 sm:text-2xl',
        props.color == 'purple' && 'bg-light-purple text-purple-800',
        props.color == 'red' && 'bg-light-red text-red-800',
        props.color == 'orange' && 'bg-orange text-amber-900',
      ]"
    >
      {{ props.step }}
    </div>
    <slot name="text"></slot>
  </div>
</template>
