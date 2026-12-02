import { createContext, useContext } from 'react'

export type ToastVariant = 'success' | 'error'

export interface ToastContextValue {
  showToast: (title: string, description?: string, variant?: ToastVariant) => void
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used inside ToastProvider')
  }
  return ctx
}
