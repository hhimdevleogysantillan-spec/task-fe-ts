// stores/snackbar.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

type SnackbarType = 'success' | 'error' | 'warning' | 'info'

const icons: Record<SnackbarType, string> = {
  success: 'mdi-check-circle',
  error: 'mdi-alert-circle',
  warning: 'mdi-alert',
  info: 'mdi-information',
}

export const useSnackbarStore = defineStore('snackbar', () => {
  const show = ref(false)
  const text = ref('')
  const color = ref<SnackbarType>('success')
  const icon = ref('')
  const timeout = ref(3000)

  const notify = (message: string, type: SnackbarType = 'success', duration = 3000) => {
    text.value = message
    color.value = type
    icon.value = icons[type]
    timeout.value = duration
    show.value = true
  }

  return { show, text, color, icon, timeout, notify }
})
