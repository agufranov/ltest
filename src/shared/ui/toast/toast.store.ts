import { create } from 'zustand'

export interface ToastItem {
  id: number
  message: string
  tone: 'success' | 'error'
}

interface ToastState {
  items: ToastItem[]
  show: (message: string, tone: ToastItem['tone']) => void
  dismiss: (id: number) => void
}

export const useToastStore = create<ToastState>((set, get) => ({
  items: [],
  show: (message, tone) => {
    const id = Date.now()
    set((state) => ({ items: [...state.items, { id, message, tone }] }))
    window.setTimeout(() => get().dismiss(id), 4000)
  },
  dismiss: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
}))
