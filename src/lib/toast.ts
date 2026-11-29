export type ToastItem = { id: number; text: string; kind: 'xp' | 'badge' | 'info' | 'error' }
type Listener = (item: ToastItem) => void
const listeners = new Set<Listener>()
let seq = 1

export function toast(text: string, kind: ToastItem['kind'] = 'info') {
  const item: ToastItem = { id: seq++, text, kind }
  listeners.forEach((l) => l(item))
}
export function subscribeToasts(fn: Listener) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
