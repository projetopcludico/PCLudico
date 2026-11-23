<script setup>
import GameBoard from '@/components/game/GameBoard.vue'
import { useGameView } from '@/composables/useGameView'
import { computed } from 'vue'

const {
  pageRef,
  sequenceRefs,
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
    if (soundObj?.path) audioStore.playAudio(soundObj.path)
  },
  onSelect(choice) {
    audioStore.playAudio(choice.path)
    sequenceStore.selectChoice(choice)
  },
})

const isPlaying = computed(() => audioStore.sequenceIsPlaying)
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
    :playing-index="isPlaying ? audioStore.currentIndex : -1"
    @repeat="audioStore.playSequence(sequenceStore.sequence)"
    @register-tile="(index, element) => (sequenceRefs[index] = element)"
    @select="handleSelect"
    @answer="onAnswer"
  />
</template>
