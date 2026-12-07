<script setup>
const emit = defineEmits(['click'])

defineProps({
  title: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div
    class="group p-0.5 rounded-4xl bg-linear-to-b from-blue via-red to-orange transition-all duration-200 hover:-translate-y-2 contrast:bg-accent contrast:bg-none"
  >
    <button
      class="relative flex h-full w-full min-w-0 cursor-pointer flex-col gap-4 rounded-4xl bg-white p-4 sm:p-6 dark:bg-slate-900 contrast:bg-surface contrast:text-ink"
      @click="emit('click')"
    >
      <div class="flex w-full justify-center">
        <img
          v-if="image"
          :src="image"
          alt=""
          class="aspect-4/3 w-full max-w-64 object-contain transition-transform duration-200 motion-safe:group-hover:scale-105"
        />
      </div>

      <div class="flex flex-col gap-2">
        <h3 class="text-left text-xl font-semibold tracking-tight lg:text-2xl">
          {{ title }}
        </h3>

        <p
          v-if="description"
          class="text-base text-left text-gray-500 dark:text-gray-400 leading-relaxed contrast:text-muted"
        >
          {{ description }}
        </p>
      </div>
    </button>
  </div>
</template>
