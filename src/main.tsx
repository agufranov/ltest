import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './app/app.component'
import './app/styles.css'

async function enableMocking() {
  if (import.meta.env.VITE_ENABLE_MOCKS === 'false') return

  const { worker } = await import('./shared/api/mocks/browser')
  await worker.start({ onUnhandledRequest: 'bypass' })
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
