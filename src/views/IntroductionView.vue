<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import gsap from 'gsap'
import { useApplicationStore } from '@/stores/application'
import { useCampaignProgressStore } from '@/stores/campaignProgress'
import { useTransitionOverlay } from '@/composables/useTransitionOverlay'
import CloudBackground from '@/components/decorators/CloudBackground.vue'

const route = useRoute()
const router = useRouter()
const applicationStore = useApplicationStore()
const campaignProgress = useCampaignProgressStore()
const { fadeIn, fadeOut } = useTransitionOverlay()

const pageRef = ref(null)
const titleRef = ref(null)
const textRef = ref(null)
const buttonRef = ref(null)

const gameType = route.params.gameType
const story = applicationStore.gameStories[gameType]
const difficulty = route.query.difficulty || 'easy'
const mode = route.query.mode || 'campaign'

const startPhase = computed(() => {
  if (mode === 'phase') return 'one'
  return campaignProgress.getNextUnlockedPhase(gameType, difficulty) || 'one'
})

let ctx

onMounted(() => {
  fadeOut(0.4)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 })

    timeline
      .from(titleRef.value, { opacity: 0, y: 50, duration: 0.9 })
      .from(
        textRef.value?.children || [],
        { opacity: 0, y: 25, duration: 0.6, stagger: 0.18 },
        '-=0.3',
      )
      .from(buttonRef.value, { opacity: 0, scale: 0.9, duration: 0.5 }, '-=0.2')
  }, pageRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})

function goToGame() {
  fadeIn(0.4).then(() => {
    router.push(`/game/${gameType}/${difficulty}/${startPhase.value}/`)
  })
}
</script>

<template>
  <section
    ref="pageRef"
    :data-mode="gameType"
    class="narrative-scene relative isolate flex min-h-dvh cursor-pointer flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-14"
    @click="goToGame"
  >
    <CloudBackground class="contrast:hidden" />

    <div
      class="narrative-panel relative z-10 max-w-2xl w-full contrast:rounded-2xl contrast:p-4 sm:contrast:p-8"
    >
      <h1
        ref="titleRef"
        class="mb-4 text-center text-[calc(clamp(1.75rem,6vw,3.75rem)*var(--font-scale,1))] leading-tight font-bold tracking-tight text-slate-800 dark:text-white contrast:text-accent"
      >
        {{ story?.title }}
      </h1>

      <div ref="textRef" class="space-y-3 sm:space-y-5">
        <p
          v-for="(paragraph, i) in story?.paragraphs"
          :key="i"
          class="text-base md:text-lg text-slate-600 leading-relaxed dark:text-gray-300 contrast:text-muted"
        >
          {{ paragraph }}
        </p>
      </div>

      <div ref="buttonRef" class="mt-6 flex justify-center sm:mt-10">
        <button
          type="button"
          class="action-control inline-flex min-h-[44px] max-w-full cursor-pointer items-center gap-2 rounded-2xl bg-white/85 px-4 py-3 text-center font-medium text-slate-700 shadow-lg shadow-sky-200/50 transition-colors hover:bg-white sm:rounded-full sm:px-8 dark:shadow-none contrast:shadow-none"
        >
          Começar jogo
          <span class="mdi mdi-arrow-down" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </section>
</template>
