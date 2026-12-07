import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const FONT_SCALE_KEY = 'pcludico-font-scale'
const FONT_SCALES = [100, 125, 150, 175, 200]

function loadFontScale() {
  try {
    const saved = localStorage.getItem(FONT_SCALE_KEY)
    if (saved !== null) {
      const scale = Number(saved)
      return FONT_SCALES.includes(scale) ? scale : 100
    }

    // A preferência anterior era gravada em pixels, com base de 16 px.
    const legacy = Number(localStorage.getItem('fontSize'))
    if (legacy >= 14 && legacy <= 22) {
      return legacy >= 18 ? 125 : 100
    }
  } catch {
    // O armazenamento pode estar bloqueado pelo navegador.
  }
  return 100
}

export const useAppearanceStore = defineStore('appearance', () => {
  const root = document.documentElement
  const isDark = ref(root.classList.contains('dark'))
  const highContrast = ref(root.dataset.contrast === 'high')
  const fontScale = ref(loadFontScale())

  function save(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      // A escolha continua válida durante a sessão.
    }
  }

  watch(
    isDark,
    (enabled) => {
      root.classList.toggle('dark', enabled)
      save('theme', enabled ? 'dark' : 'light')
    },
    { flush: 'sync' },
  )

  watch(
    highContrast,
    (enabled) => {
      root.dataset.contrast = enabled ? 'high' : 'standard'
      save('pcludico-high-contrast', String(enabled))
    },
    { flush: 'sync' },
  )

  watch(
    fontScale,
    (scale, previous) => {
      root.style.setProperty('--font-scale', scale / 100)
      root.toggleAttribute('data-enlarged-text', scale > 100)
      if (previous !== undefined) save(FONT_SCALE_KEY, String(scale))
    },
    { immediate: true, flush: 'sync' },
  )

  function changeFontScale(step) {
    const next = FONT_SCALES[FONT_SCALES.indexOf(fontScale.value) + step]
    if (next !== undefined) fontScale.value = next
  }

  function resetFontScale() {
    fontScale.value = FONT_SCALES[0]
  }

  return { isDark, highContrast, fontScale, changeFontScale, resetFontScale }
})
