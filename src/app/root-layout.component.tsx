import { Link, Outlet } from '@tanstack/react-router'

import { ToastViewport } from '../shared/ui/toast/toast-viewport.component'

export function RootLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" search={{ page: 1 }} className="brand">
          <span className="brand__mark">ЛТ</span>
          <span>Логистик торги</span>
        </Link>
        <div className="topbar__profile">
          <span className="status-dot" />
          ООО «ТрансЛайн»
        </div>
      </header>
      <Outlet />
      <ToastViewport />
    </div>
  )
}
