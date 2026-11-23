<script setup>
import AppFooter from '@/components/layouts/AppFooter.vue'
import AppHeader from '@/components/layouts/AppHeader.vue'
</script>
<template>
  <div class="flex min-h-dvh flex-col bg-white text-slate-800 dark:bg-slate-900 dark:text-white">
    <AppHeader />
    <main class="custom-scrollbar min-w-0 flex-1">
      <RouterView />
    </main>
    <AppFooter class="w-full" />
  </div>
</template>
