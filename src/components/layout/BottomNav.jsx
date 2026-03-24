import { NavLink } from 'react-router-dom'
import useTripStore from '../../store/useTripStore'

function Tab({ to, label, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center gap-0.5 px-3 py-2 text-xs font-hand font-semibold transition-colors ${
          isActive ? 'text-earth-300' : 'text-paper-400'
        }`
      }
    >
      <span className="text-xl leading-none">{icon}</span>
      {label}
    </NavLink>
  )
}

export default function BottomNav() {
  const activeTripId = useTripStore((s) => s.activeTripId)

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 border-t border-ink-800 flex items-center justify-around safe-area-pb z-50" style={{backgroundColor:'#2c1a0e'}}>
      <Tab to="/" label="Home" icon="🏠" />
      <Tab to="/map/regions" label="Map" icon="🗺️" />
      {activeTripId && <Tab to={`/trips/${activeTripId}/journal`} label="Journal" icon="📓" />}
      {activeTripId && <Tab to={`/trips/${activeTripId}/language`} label="Language" icon="🗣️" />}
      <Tab to="/gallery" label="Gallery" icon="📷" />
      <Tab to="/foods/diary" label="Foods" icon="🍜" />
    </nav>
  )
}
