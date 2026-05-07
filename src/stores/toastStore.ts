import { defineStore } from 'pinia'

export type ToastType = 'info' | 'success' | 'error'

interface ToastState {
  visible: boolean
  message: string
  type: ToastType
}

let hideTimer: number | undefined

export const useToastStore = defineStore('toast', {
  state: (): ToastState => ({
    visible: false,
    message: '',
    type: 'info',
  }),
  actions: {
    show(message: string, type: ToastType = 'info', duration = 2400) {
      this.message = message
      this.type = type
      this.visible = true
      if (hideTimer) {
        clearTimeout(hideTimer)
      }
      hideTimer = window.setTimeout(() => {
        this.visible = false
      }, duration)
    },
    hide() {
      this.visible = false
      if (hideTimer) {
        clearTimeout(hideTimer)
        hideTimer = undefined
      }
    },
  },
})

