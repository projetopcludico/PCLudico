import { onUnmounted, ref } from 'vue'
import gsap from 'gsap'

export function useFeedbackAnimation(sequenceRefs) {
  const feedback = ref(null)
  let context
  let indicatorTimeout

  function playFeedback(index, status) {
    context?.revert()
    clearTimeout(indicatorTimeout)
    feedback.value = { index, status }
    indicatorTimeout = setTimeout(() => (feedback.value = null), 750)

    const tile = sequenceRefs.value[index]
    if (!tile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    context = gsap.context(() => {
      const timeline = gsap.timeline()
      const correct = status === 'correct'
      timeline.fromTo(
        tile,
        { '--feedback-spread': '0px', '--feedback-opacity': 0.4 },
        {
          '--feedback-spread': '8px',
          '--feedback-opacity': 0.3,
          ...(correct && { scale: 1.12 }),
          duration: correct ? 0.2 : 0.05,
          ease: 'power2.out',
        },
      )
      timeline.to(
        tile,
        {
          '--feedback-opacity': 0,
          ...(correct && { scale: 1 }),
          duration: 0.3,
          ease: 'power2.inOut',
          clearProps: '--feedback-spread,--feedback-opacity',
        },
        correct ? '+=0.1' : '+=0',
      )
    }, tile)
  }

  onUnmounted(() => {
    clearTimeout(indicatorTimeout)
    context?.revert()
  })

  return { feedback, playFeedback }
}
