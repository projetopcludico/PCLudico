<script setup>
import GameBoard from '@/components/game/GameBoard.vue'
import { useGameView } from '@/composables/useGameView'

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
} = useGameView('numbers', {
  onTryAgain({ difficulty, phase, goToFeedBack, start }) {
    const { length, amountOperations, maxOperator, maxStart, numberDiscover, timeLimit } =
      applicationStore.numberDifficulties[difficulty].params
    const currentLimit = timeLimit[phase]

    sequenceStore.generateNumberSequence(
      length,
      amountOperations,
      maxOperator,
      maxStart,
      numberDiscover,
    )

    if (start) timeStamp.start(true, currentLimit, goToFeedBack)
  },
  onMount() {
    audioStore.playBackground('numbers')
  },
  onSelect(choice) {
    sequenceStore.selectChoice(choice)
    if (choice.path) audioStore.playAudio(choice.path)
  },
})
</script>

<template>
  <GameBoard
    ref="pageRef"
    mode="numbers"
    :difficulty="difficulty"
    :phase="phase"
    :description="description"
    :time="timeStamp.formattedTime"
    :sequence="sequenceStore.sequence"
    :choices="sequenceStore.finalChoices"
    :selected-id="sequenceStore.selectedChoice?.id"
    :hits="applicationStore.getResponses('numbers')"
    :required-hits="applicationStore.requiredResponses.numbers"
    :feedback="feedback"
    @register-tile="(index, element) => (sequenceRefs[index] = element)"
    @select="handleSelect"
    @answer="onAnswer"
  />
</template>
