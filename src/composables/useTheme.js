import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'finance-theme'

const isDark = ref(false)

export function useTheme() {
  const initTheme = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      isDark.value = stored === 'dark'
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    applyTheme()
  }

  const applyTheme = () => {
    if (isDark.value) {
      document.documentElement.setAttribute('data-theme', 'dark')
      document.body.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
      document.body.removeAttribute('data-theme')
    }
  }

  const toggleTheme = () => {
    isDark.value = !isDark.value
    localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
    applyTheme()
  }

  watch(isDark, applyTheme)

  onMounted(() => {
    initTheme()
  })

  return {
    isDark,
    toggleTheme,
  }
}
