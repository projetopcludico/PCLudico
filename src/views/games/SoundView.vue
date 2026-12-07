<script setup>
import GameBoard from '@/components/game/GameBoard.vue'
import { useGameView } from '@/composables/useGameView'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const soundTarget = ref(null)
const playback = ref('')

function prepareSound(target) {
  soundTarget.value = target
  playback.value = 'loading'
}

function markPlaying() {
  playback.value = 'playing'
}

function markLoading() {
  playback.value = 'loading'
}

function markStopped() {
  playback.value = ''
}

const playbackEvents = {
  playing: markPlaying,
  waiting: markLoading,
  ended: markStopped,
  error: markStopped,
}

const {
  pageRef,
  sequenceRefs,
  feedback,
  difficulty,
  timeStamp,
  phase,
  description,
  audioStore,
  sequenceStore,
  applicationStore,
  handleSelect,
  onAnswer,
} = useGameView('sounds', {
  onTryAgain({ difficulty, phase, goToFeedBack, start }) {
    const params = applicationStore.soundDifficulties[difficulty].params

    sequenceStore.mountObjectSequence(
      params.numberSounds,
      30,
      params.discover,
      applicationStore.soundObjects,
    )

    if (start) timeStamp.start(true, params.timeLimit[phase], goToFeedBack)
  },
  onBeforeAnswer(index, soundObj) {
    if (soundObj?.path) {
      prepareSound({ index })
      audioStore.playAudio(soundObj.path)
    }
  },
  onSelect(choice) {
    prepareSound({ choice: choice.id })
    audioStore.playAudio(choice.path)
    sequenceStore.selectChoice(choice)
  },
})

const isPlaying = computed(() => audioStore.sequenceIsPlaying)
const playingIndex = computed(() => {
  if (playback.value !== 'playing') return -1
  return (
    soundTarget.value?.index ??
    (isPlaying.value && !soundTarget.value ? audioStore.currentIndex : -1)
  )
})

function repeatSounds() {
  prepareSound(null)
  audioStore.playSequence(sequenceStore.sequence)
}

onMounted(() => {
  for (const [event, handler] of Object.entries(playbackEvents)) {
    audioStore.sound.addEventListener(event, handler)
  }
})

onUnmounted(() => {
  for (const [event, handler] of Object.entries(playbackEvents)) {
    audioStore.sound.removeEventListener(event, handler)
  }
})
</script>

<template>
  <GameBoard
    ref="pageRef"
    mode="sounds"
    :difficulty="difficulty"
    :phase="phase"
    :description="description"
    :time="timeStamp.formattedTime"
    :sequence="sequenceStore.sequence"
    :choices="sequenceStore.finalChoices"
    :selected-id="sequenceStore.selectedChoice?.id"
    :hits="applicationStore.getResponses('sounds')"
    :required-hits="applicationStore.requiredResponses.sounds"
    :playing="isPlaying"
    :playing-index="playingIndex"
    :playing-choice="playback === 'playing' ? soundTarget?.choice : undefined"
    :loading-sound="playback === 'loading'"
    @repeat="repeatSounds"
    :feedback="feedback"
    @register-tile="(index, element) => (sequenceRefs[index] = element)"
    @select="handleSelect"
    @answer="onAnswer"
  />
</template>
