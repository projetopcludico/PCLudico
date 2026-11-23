<script setup>
const props = defineProps({
  text: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <RouterLink to="/" class="inline-flex min-h-[44px] items-center gap-2">
    <img class="size-8 shrink-0" src="/imgs/logo.svg" alt="" />
    <span class="font-sour-gummy text-xl font-semibold md:text-2xl">{{ props.text }}</span>
  </RouterLink>
</template>
