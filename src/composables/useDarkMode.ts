import { ref, watch } from 'vue'

const STORAGE_KEY = 'finance-dashboard-dark-mode'

// Shared state - created once at module load
const isDark = ref(false)

const applyDarkMode = (dark: boolean) => {
  if (dark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

const toggleDark = () => {
  isDark.value = !isDark.value
}

// Initialize immediately when module loads (not in component lifecycle)
const stored = localStorage.getItem(STORAGE_KEY)
if (stored !== null) {
  try {
    isDark.value = JSON.parse(stored)
  } catch {
    isDark.value = false
  }
}
applyDarkMode(isDark.value)

// Set up watcher immediately at module level
watch(isDark, (newValue) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newValue))
  applyDarkMode(newValue)
})

export function useDarkMode() {
  return {
    isDark,
    toggleDark
  }
}
