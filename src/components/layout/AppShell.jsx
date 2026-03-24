import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import OfflineBanner from './OfflineBanner'

export default function AppShell() {
  return (
    <div className="flex h-screen overflow-hidden" style={{backgroundColor:'#e0c99a'}}>
      <OfflineBanner />

      {/* Sidebar — desktop only */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-ink-900" style={{backgroundColor:'#2c1a0e'}}>
        <Sidebar />
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
        <Outlet />
      </main>

      {/* Bottom nav — mobile only */}
      <BottomNav />
    </div>
  )
}
