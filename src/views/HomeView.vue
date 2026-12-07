<script setup>
import { computed, ref } from 'vue'
import AppButton from '@/components/buttons/AppButton.vue'
import SelectButton from '@/components/buttons/SelectButton.vue'
import AdventureCard from '@/components/cards/AdventureCard.vue'
import InstructionCard from '@/components/cards/InstructionCard.vue'
import PuzzleBoard from '@/components/cards/PuzzleBoard.vue'
import SymbolsBackground from '@/components/decorators/SymbolsBackground.vue'

import { useRouter } from 'vue-router'
import { usePageTransition } from '@/composables/usePageTransition'
import { useApplicationStore } from '@/stores/application'
import { useCampaignProgressStore } from '@/stores/campaignProgress'
import { useAchievementStore } from '@/stores/achievements'
const router = useRouter()
const applicationStore = useApplicationStore()
const campaignProgress = useCampaignProgressStore()
const achievementStore = useAchievementStore()

const pageRef = ref(null)
const { exit } = usePageTransition()

const gameMode = ref('campaign')
const gameDifficulty = ref('easy')
const gameType = ref('forms')

const templates = [
  { value: 'mdi mdi-music', type: 'icon', color: '#FF9E97' },
  { value: 'mdi mdi-music-note', type: 'icon', color: '#A0DCFF' },
  { value: 'mdi mdi-triangle-outline', type: 'icon', color: '#D599FF' },
  { value: 'mdi mdi-circle-outline', type: 'icon', color: '#FFD393' },
  { value: 'mdi mdi-circle', type: 'icon', color: '#D599FF' },
  { value: 'mdi mdi-rectangle-outline', type: 'icon', color: '#D599FF' },
  { value: 'mdi mdi-rectangle', type: 'icon', color: '#A0DCFF' },
  { value: 'mdi mdi-square-outline', type: 'icon', color: '#FFBC5C' },
  { value: '/imgs/icons/canopo.svg', type: 'svg', color: '#A0DCFF' },
  { value: '/imgs/icons/abutre.svg', type: 'svg', color: '#BFFF95' },
  { value: '/imgs/icons/egipcio.svg', type: 'svg', color: '#FBF37D' },
  { value: '/imgs/icons/esfinge.svg', type: 'svg', color: '#FFD393' },
  { value: '/imgs/icons/pilo.svg', type: 'svg', color: '#D599FF' },
]

const gameConfig = computed(() => [
  {
    titleClass: 'text-purple dark:text-purple-dark',
    buttons: [
      {
        text: 'Campanha',
        icon: 'mdi mdi-trophy',
        color: 'purple',
        selected: computed(() => gameMode.value === 'campaign'),
        click: () => (gameMode.value = 'campaign'),
      },
      {
        text: 'Fase',
        icon: 'mdi mdi-flag',
        color: 'purple',
        selected: computed(() => gameMode.value === 'phase'),
        click: () => (gameMode.value = 'phase'),
      },
    ],
  },
  {
    titleClass: 'text-red',
    buttons: [
      {
        text: 'Fácil',
        icon: 'mdi mdi-emoticon-happy-outline',
        color: 'red',
        selected: computed(() => gameDifficulty.value === 'easy'),
        disabled: computed(
          () =>
            gameMode.value === 'campaign' &&
            !campaignProgress.canAccessDifficulty(gameType.value, 'easy'),
        ),
        click: () => (gameDifficulty.value = 'easy'),
      },
      {
        text: 'Médio',
        icon: 'mdi mdi-emoticon-neutral-outline',
        color: 'red',
        selected: computed(() => gameDifficulty.value === 'medium'),
        disabled: computed(
          () =>
            gameMode.value === 'campaign' &&
            !campaignProgress.canAccessDifficulty(gameType.value, 'medium'),
        ),
        click: () => (gameDifficulty.value = 'medium'),
      },
      {
        text: 'Difícil',
        icon: 'mdi mdi-emoticon-sad-outline',
        color: 'red',
        selected: computed(() => gameDifficulty.value === 'hard'),
        disabled: computed(
          () =>
            gameMode.value === 'campaign' &&
            !campaignProgress.canAccessDifficulty(gameType.value, 'hard'),
        ),
        click: () => (gameDifficulty.value = 'hard'),
      },
    ],
  },
  {
    titleClass: 'text-orange',
    buttons: [
      {
        text: 'Formas',
        icon: 'mdi mdi-shape-outline',
        color: 'orange',
        selected: computed(() => gameType.value === 'forms'),
        disabled: computed(
          () => gameMode.value === 'campaign' && !campaignProgress.canAccessGameType('forms'),
        ),
        click: () => (gameType.value = 'forms'),
      },
      {
        text: 'Números',
        icon: 'mdi mdi-calculator-variant-outline',
        color: 'orange',
        selected: computed(() => gameType.value === 'numbers'),
        disabled: computed(
          () => gameMode.value === 'campaign' && !campaignProgress.canAccessGameType('numbers'),
        ),
        click: () => (gameType.value = 'numbers'),
      },
      {
        text: 'Sons',
        icon: 'mdi mdi-music-note',
        color: 'orange',
        selected: computed(() => gameType.value === 'sounds'),
        disabled: computed(
          () => gameMode.value === 'campaign' && !campaignProgress.canAccessGameType('sounds'),
        ),
        click: () => (gameType.value = 'sounds'),
      },
    ],
  },
])

const cards = [
  {
    mode: 'forms',
    title: 'Ajude a desvendar mistérios antigos!',
    image: '/imgs/cards/piramide.svg',
    description:
      'Preste atenção na sequência e desvende enigmas escondidos nas pirâmides do Egito.',
  },
  {
    mode: 'numbers',
    title: 'Decodifique e descubra a mensagem!',
    image: '/imgs/cards/maquina.svg',
    description:
      'Ajude cientististas a descobrir a transmissão que uma civilização avançada deixou.',
  },
  {
    mode: 'sounds',
    title: 'Ajude a compor a música da banda',
    image: '/imgs/cards/musica.svg',
    description:
      'Preste atenção na sequência de instrumentos e animais, e ajude a banda a terminar a música',
  },
]

async function goToGame() {
  applicationStore.setGameMode(gameMode.value)
  await exit()
  router.push({
    name: 'introduction-view',
    params: { gameType: gameType.value },
    query: { difficulty: gameDifficulty.value, mode: gameMode.value },
  })
}
</script>
<template>
  <section ref="pageRef" class="h-full w-full">
    <div
      class="mx-auto flex max-w-[92rem] flex-col items-center gap-8 px-3 py-3 sm:gap-14 sm:px-6 sm:py-8 xl:px-12"
    >
      <div class="relative flex w-full justify-center">
        <SymbolsBackground :templates="templates" />
        <video
          controls
          src="/videos/tutorial.mp4"
          class="relative z-10 aspect-video w-full max-w-4xl rounded-2xl bg-slate-900 contrast:bg-surface contrast:ring-1 contrast:ring-edge object-contain sm:rounded-4xl"
        >
          <span class="mdi mdi-play text-6xl"></span>
        </video>
      </div>
      <div class="grid w-full items-start gap-6 lg:grid-cols-5 xl:gap-10">
        <div class="flex min-w-0 flex-col gap-3 lg:col-span-2">
          <h1
            class="font-sour-gummy text-3xl font-bold uppercase text-gray-500 sm:text-4xl dark:text-white contrast:text-ink"
          >
            configure sua aventura!
          </h1>
          <InstructionCard step="1" color="purple">
            <template #text>
              <p class="text-gray-500 dark:text-white contrast:text-muted font-semibold">
                Escolha o
                <span class="text-purple-800 dark:text-purple contrast:text-accent">modo</span> que
                você quer jogar:
                <span class="text-purple-800 dark:text-purple contrast:text-accent"
                  >fase ou campanha.</span
                >
              </p>
            </template>
          </InstructionCard>
          <InstructionCard step="2" color="red">
            <template #text>
              <p class="text-gray-500 dark:text-white contrast:text-muted font-semibold">
                Selecione o nível do jogo:
                <span class="text-red-800 dark:text-red contrast:text-accent"
                  >fácil, médio ou difícil.</span
                >
              </p>
            </template>
          </InstructionCard>
          <InstructionCard step="3" color="orange">
            <template #text>
              <p class="text-gray-500 dark:text-white contrast:text-muted font-semibold">
                Por último, escolha o tipo de jogo:
                <span class="text-amber-900 dark:text-orange contrast:text-accent"
                  >formas, números ou sons.</span
                >
              </p>
            </template>
          </InstructionCard>
        </div>
        <div
          data-tone="blue"
          class="flex min-w-0 flex-col gap-4 rounded-2xl border-2 border-blue contrast:border-edge contrast:bg-surface p-3 sm:p-5 lg:col-span-3"
        >
          <ul class="grid gap-3 sm:grid-cols-3 sm:gap-4">
            <li
              class="grid min-w-0 auto-cols-fr auto-rows-fr grid-flow-col gap-1.5 border-b border-slate-200 pb-3 last:border-b-0 last:pb-0 sm:grid-flow-row sm:content-start sm:gap-3 sm:border-b-0 sm:pb-0 dark:border-slate-700 contrast:border-edge"
              v-for="(config, index) in gameConfig"
              :key="index"
            >
              <SelectButton
                v-for="(button, index) in config.buttons"
                :key="index"
                :text="button.text"
                :icon="button.icon"
                :selected="button.selected.value"
                :disabled="button.disabled?.value ?? false"
                :color="button.color"
                @select="button.click"
              />
            </li>
          </ul>
          <div>
            <AppButton text="Iniciar Jogo" mode="blue" @click="goToGame" />
          </div>
        </div>
      </div>
    </div>
    <div
      class="relative mx-auto mt-8 flex max-w-[86rem] flex-col items-center gap-6 border-t-2 border-gray-200 px-3 py-8 sm:px-6 sm:py-12 dark:border-slate-700 contrast:border-edge"
    >
      <h2
        class="text-center font-sour-gummy text-3xl font-bold uppercase text-gray-500 sm:text-4xl dark:text-white contrast:text-ink"
      >
        descubra novas histórias
      </h2>
      <div class="grid w-full max-w-xl gap-4 md:max-w-none md:grid-cols-3 lg:gap-6">
        <AdventureCard
          v-for="(card, index) in cards"
          :key="index"
          :data-mode="card.mode"
          :title="card.title"
          :image="card.image"
          :description="card.description"
        />
      </div>
    </div>
    <div
      class="relative isolate mx-auto flex max-w-[86rem] flex-col items-center gap-4 overflow-x-clip border-t-2 border-gray-200 px-3 py-8 sm:px-6 sm:py-12 dark:border-slate-700 contrast:border-edge"
    >
      <SymbolsBackground :templates="templates" :with-numbers="false" />
      <div class="relative z-10 flex flex-col items-center gap-4">
        <h2 class="text-center font-sour-gummy text-3xl font-bold uppercase sm:text-4xl">
          monte o quebra-cabeça
        </h2>
        <p class="font-semibold text-center max-w-2xl">
          Complete os três níveis de cada aventura para revelar as nove peças do seu quebra-cabeça.
          Quando uma linha se completa, as peças se unem — complete tudo e o quebra-cabeça se forma.
        </p>
      </div>
      <div class="relative z-10 flex w-full flex-col items-center gap-4 text-center">
        <div class="flex w-full justify-center py-4">
          <div
            v-if="achievementStore.totalUnlockeds <= 0"
            class="w-full flex flex-col gap-4 items-center"
          >
            <img class="w-full max-w-lg" src="/imgs/feedbacks/forms-feedback.svg" alt="" />
            <p class="font-sour-gummy font-semibold text-2xl">
              Jogue para achar as peças do quebra-cabeça
            </p>
          </div>
          <PuzzleBoard v-else />
        </div>
        <p class="text-sm font-semibold">
          {{ achievementStore.totalUnlockeds }}/9 peças desbloqueadas
        </p>
      </div>
    </div>
  </section>
</template>
