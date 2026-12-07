<script setup>
import { ref } from 'vue'
import AppButton from '@/components/buttons/AppButton.vue'
import GameButton from '@/components/buttons/GameButton.vue'
import GameDescription from '@/components/cards/GameDescription.vue'
import GameHeader from '@/components/layouts/GameHeader.vue'

const props = defineProps({
  mode: {
    type: String,
    required: true,
    validator: (value) => ['forms', 'numbers', 'sounds'].includes(value),
  },
  difficulty: { type: String, required: true },
  phase: { type: String, required: true },
  description: { type: String, required: true },
  time: { type: String, required: true },
  sequence: { type: Array, required: true },
  choices: { type: Array, required: true },
  selectedId: { type: Number, default: undefined },
  hits: { type: Number, required: true },
  requiredHits: { type: Number, required: true },
  playing: { type: Boolean, default: false },
  playingIndex: { type: Number, default: -1 },
  playingChoice: { type: Number, default: undefined },
  loadingSound: { type: Boolean, default: false },
  feedback: { type: Object, default: null },
})

const emit = defineEmits(['answer', 'select', 'repeat', 'registerTile'])
const sequenceGrid = ref(null)

function selectChoice(choice, event) {
  const wasSelected = props.selectedId === choice.id
  emit('select', choice)
  if (event.detail === 0 && !wasSelected) {
    sequenceGrid.value?.querySelector('[data-gap]')?.focus()
  }
}

function tileAppearance(item, isChoice = false) {
  if (item.name === 'discover') return { icon: item.icon, name: item.name }
  if (props.mode === 'forms') {
    return { icon: item.icon, svg: true, color: item.color, background: item.background }
  }
  if (props.mode === 'numbers') {
    return {
      number: item.value,
      color: isChoice ? '#806500' : '#682394',
      background: isChoice ? '#FBE97D' : '#D599FF',
    }
  }
  return {
    icon: isChoice ? 'mdi mdi-music' : 'mdi mdi-music-note',
    color: isChoice ? '#075B89' : '#932D29',
    background: isChoice ? '#A0DCFF' : '#FF9E97',
  }
}

function sequenceLabel(item, index) {
  const position = index + 1
  if (item.name === 'discover') return `Lacuna na posição ${position}`
  if (props.mode === 'sounds') return `Ouvir som na posição ${position}`
  return `Posição ${position}: ${item.value ?? item.name}`
}
</script>

<template>
  <div
    :data-mode="mode"
    class="game-scene min-h-dvh px-[12px] py-3 text-white sm:px-6 sm:py-6 xl:px-10"
  >
    <div class="mx-auto flex max-w-[92rem] flex-col gap-4 sm:gap-6">
      <GameHeader :time="time" />
      <div class="game-layout grid items-start gap-4 sm:gap-6">
        <section
          class="game-panel min-w-0 rounded-2xl p-[12px] sm:p-5"
          aria-labelledby="sequence-title"
        >
          <h2 id="sequence-title" class="mb-3 font-sour-gummy text-xl font-semibold sm:text-2xl">
            Sequência
          </h2>
          <div
            ref="sequenceGrid"
            class="sequence-grid grid grid-cols-5 gap-[6px] sm:gap-2 lg:gap-2.5"
            :class="{ 'sequence-grid--numbers': mode === 'numbers' }"
          >
            <GameButton
              v-for="({ id, object }, index) in sequence"
              :key="id"
              :ref="(button) => emit('registerTile', index, button?.$el)"
              v-bind="tileAppearance(object)"
              :aria-label="sequenceLabel(object, index)"
              :data-gap="object.name === 'discover' ? '' : undefined"
              :tabindex="mode !== 'sounds' && object.name !== 'discover' ? -1 : undefined"
              :playing="playingIndex === index"
              :animate-playing="playing"
              :feedback="feedback?.index === index ? feedback.status : undefined"
              :class="
                selectedId !== undefined &&
                object.name === 'discover' &&
                'motion-safe:[&_.tile-icon]:animate-shake'
              "
              @select="emit('answer', index)"
            />
          </div>
          <div
            class="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-t border-white/25 pt-4 sm:mt-5 contrast:border-edge"
          >
            <section class="min-w-0 flex-1 basis-48">
              <h2 class="mb-2 font-sour-gummy text-xl font-semibold sm:text-2xl">Alternativas</h2>
              <div class="flex flex-wrap gap-1.5 sm:gap-2">
                <GameButton
                  v-for="(choice, index) in choices"
                  data-tile="alternative"
                  :key="choice.id"
                  v-bind="tileAppearance(choice, true)"
                  :aria-label="
                    mode === 'sounds'
                      ? `Ouvir alternativa ${index + 1}`
                      : `Alternativa ${index + 1}: ${choice.value ?? choice.name}`
                  "
                  :aria-pressed="selectedId === choice.id"
                  :selected="selectedId === choice.id"
                  :playing="playingChoice === choice.id"
                  :animate-playing="false"
                  class="w-[clamp(46px,10vw,5.5rem)]"
                  :class="{ 'number-choice': mode === 'numbers' }"
                  @select="selectChoice(choice, $event)"
                />
              </div>
            </section>
            <section class="shrink-0">
              <h2 class="mb-2 font-sour-gummy text-xl font-semibold sm:text-2xl">Acertos</h2>
              <p
                class="rounded-xl bg-black/30 px-3 py-2 text-center font-sour-gummy text-xl font-semibold tabular-nums contrast:bg-canvas contrast:ring-1 contrast:ring-edge"
                role="status"
              >
                {{ hits }} / {{ requiredHits }}
              </p>
            </section>
            <div v-if="mode === 'sounds'" class="basis-full min-[84rem]:basis-auto">
              <AppButton
                :disabled="playing"
                :aria-busy="playing"
                :icon="playing ? 'mdi mdi-volume-high' : undefined"
                :text="playing ? 'Repetindo sons...' : 'Repetir sons'"
                @click="emit('repeat')"
              />
              <span v-if="loadingSound" class="mt-2 hidden text-sm contrast:block">
                <span class="mdi mdi-timer-sand" aria-hidden="true"></span>
                Carregando som
              </span>
            </div>
          </div>
          <p class="sr-only" role="status">
            {{
              feedback
                ? (feedback.status === 'correct' ? 'Resposta correta' : 'Resposta incorreta') +
                  ' na posição ' +
                  (feedback.index + 1)
                : ''
            }}
          </p>
          <p v-if="mode === 'sounds'" class="sr-only" role="status">
            {{
              loadingSound
                ? 'Carregando som'
                : playingChoice !== undefined || playingIndex !== -1
                  ? 'Reproduzindo som'
                  : ''
            }}
          </p>
        </section>
        <GameDescription :mode="mode" :difficulty="difficulty" :phase="phase" :text="description" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-scene {
  background-color: var(--scene-color);
  background-image: linear-gradient(to bottom, rgb(0 0 0 / 30%), rgb(0 0 0 / 68%)), var(--scene);
  background-position: center top;
  background-size: cover;
}

[data-mode='forms'] {
  --scene: url('/imgs/backgrounds/egypt-background-light.svg');
  --scene-color: #624218;
  --panel-color: #291b10;
  --panel-border: #e5bc77;
}

[data-mode='numbers'] {
  --scene: url('/imgs/backgrounds/cyber-background-light.svg');
  --scene-color: #11435e;
  --panel-color: #071c37;
  --panel-border: #a0dcff;
}

[data-mode='sounds'] {
  --scene: url('/imgs/backgrounds/music-background-light.svg');
  --scene-color: #642f43;
  --panel-color: #341a2e;
  --panel-border: #ffb6b3;
}

:global(.dark .game-scene[data-mode='forms']) {
  --scene: url('/imgs/backgrounds/egypt-background-dark.svg');
}

:global(.dark .game-scene[data-mode='numbers']) {
  --scene: url('/imgs/backgrounds/cyber-background-dark.svg');
}

:global(.dark .game-scene[data-mode='sounds']) {
  --scene: url('/imgs/backgrounds/music-background-dark.svg');
}

.game-panel {
  background-color: color-mix(in srgb, var(--panel-color) 84%, transparent);
  border: 1px solid color-mix(in srgb, var(--panel-border) 60%, transparent);
  box-shadow: 0 8px 26px rgb(0 0 0 / 18%);
}

.sequence-grid--numbers {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

:global(html[data-enlarged-text] .sequence-grid--numbers) {
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, max(16%, calc(4.5rem * var(--font-scale)))), 1fr)
  );
}

:global(html[data-enlarged-text] .sequence-grid--numbers .game-tile) {
  min-height: max(3.25rem, calc(1.82rem * var(--font-scale)));
}

.number-choice {
  width: min(100%, calc(clamp(46px, 10vw, 5.5rem) * var(--font-scale, 1)));
}

@media (min-width: 40rem) {
  .sequence-grid {
    grid-template-columns: repeat(10, minmax(0, 1fr));
  }

  .sequence-grid--numbers {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .game-layout {
    grid-template-columns: minmax(0, 1fr) minmax(12rem, 24%);
  }
}
</style>
