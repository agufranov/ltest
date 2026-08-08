import { useToastStore } from './toast.store'

export function ToastViewport() {
  const { items, dismiss } = useToastStore()

  return (
    <div className="toast-viewport" aria-live="polite">
      {items.map((item) => (
        <div className={`toast toast--${item.tone}`} role={item.tone === 'error' ? 'alert' : 'status'} key={item.id}>
          <span>{item.tone === 'success' ? '✓' : '!'}</span>
          <p>{item.message}</p>
          <button onClick={() => dismiss(item.id)} aria-label="Закрыть уведомление">×</button>
        </div>
      ))}
    </div>
  )
}
