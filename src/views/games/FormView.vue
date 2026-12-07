<script setup>
import GameBoard from '@/components/game/GameBoard.vue'
import { useGameView } from '@/composables/useGameView'

const {
  pageRef,
  sequenceRefs,
  feedback,
  difficulty,
  phase,
  timeStamp,
  description,
  audioStore,
  sequenceStore,
  applicationStore,
  handleSelect,
  onAnswer,
} = useGameView('forms', {
  onTryAgain({ difficulty, phase, goToFeedBack, start }) {
    const params = applicationStore.formDifficulties[difficulty].params
    const timeLimit = applicationStore.formDifficulties[difficulty].timeLimit[phase]

    sequenceStore.mountObjectSequence(
      params.numberForms,
      30,
      params.discovers,
      applicationStore.formSymbols,
    )

    if (start) timeStamp.start(true, timeLimit, goToFeedBack)
  },
  onMount() {
    audioStore.playBackground('forms')
  },
  onSelect(choice) {
    sequenceStore.selectChoice(choice)
    audioStore.playAudio(choice.path)
  },
})
</script>

<template>
  <GameBoard
    ref="pageRef"
    mode="forms"
    :difficulty="difficulty"
    :phase="phase"
    :description="description"
    :time="timeStamp.formattedTime"
    :sequence="sequenceStore.sequence"
    :choices="sequenceStore.finalChoices"
    :selected-id="sequenceStore.selectedChoice?.id"
    :hits="applicationStore.getResponses('forms')"
    :required-hits="applicationStore.requiredResponses.forms"
    :feedback="feedback"
    @register-tile="(index, element) => (sequenceRefs[index] = element)"
    @select="handleSelect"
    @answer="onAnswer"
  />
</template>
