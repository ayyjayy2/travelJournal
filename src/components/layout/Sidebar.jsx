import { NavLink, Link } from 'react-router-dom'
import useTripStore from '../../store/useTripStore'
import SyncStatus from './SyncStatus'

const ICON = {
  home: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  map: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
  gallery: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  food: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  journal: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  pin: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  language: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
    </svg>
  ),
  plus: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  ),
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-hand font-semibold transition-colors ${
          isActive
            ? 'bg-white/15 text-paper-100'
            : 'text-paper-300 hover:bg-white/10 hover:text-paper-100'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  )
}

export default function Sidebar() {
  const trips        = useTripStore((s) => s.trips)
  const activeTripId = useTripStore((s) => s.activeTripId)
  const setActiveTrip = useTripStore((s) => s.setActiveTrip)

  return (
    <div className="flex flex-col h-full px-3 py-4">
      {/* Logo */}
      <div className="flex items-center gap-2 px-3 mb-6">
        <span className="text-2xl">✈️</span>
        <span className="font-hand font-bold text-paper-100 text-2xl leading-none">Travel Journal</span>
      </div>

      {/* Global nav */}
      <div className="space-y-0.5">
        <p className="px-3 text-xs font-hand font-semibold text-ink-400 uppercase tracking-widest mb-1">Explore</p>
        <NavItem to="/"             icon={ICON.home}    label="Home" />
        <NavItem to="/map/regions"  icon={ICON.map}     label="World Map" />
        <NavItem to="/gallery"      icon={ICON.gallery} label="Gallery" />
        <NavItem to="/foods/diary"  icon={ICON.food}    label="Food Diary" />
      </div>

      {/* Divider */}
      <div className="mx-3 my-4 border-t border-white/10" />

      {/* Trip context */}
      {activeTripId && (
        <div className="space-y-0.5">
          <p className="px-3 text-xs font-hand font-semibold text-ink-400 uppercase tracking-widest mb-1">Current Trip</p>

          {/* Trip switcher */}
          <div className="px-1 mb-2">
            <select
              className="w-full text-sm font-hand border border-white/20 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-paper-400 text-paper-200"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              value={activeTripId}
              onChange={(e) => setActiveTrip(e.target.value)}
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id} style={{ backgroundColor: '#2c1a0e' }}>
                  {t.name || t.destination}
                </option>
              ))}
            </select>
          </div>

          <NavItem to={`/trips/${activeTripId}`}          icon={ICON.home}     label="Overview" />
          <NavItem to={`/trips/${activeTripId}/journal`}  icon={ICON.journal}  label="Journal" />
          <NavItem to={`/trips/${activeTripId}/map/pins`} icon={ICON.pin}      label="Pin Map" />
          <NavItem to={`/trips/${activeTripId}/foods`}    icon={ICON.food}     label="Foods" />
          <NavItem to={`/trips/${activeTripId}/language`} icon={ICON.language} label="Language" />
        </div>
      )}

      {/* New trip + sync */}
      <div className="mt-auto space-y-1">
        <Link
          to="/trips/new"
          className="flex items-center gap-2 px-3 py-2 text-sm font-hand font-semibold text-earth-300 hover:text-earth-200 transition-colors"
        >
          {ICON.plus}
          New Trip
        </Link>
        <SyncStatus />
      </div>
    </div>
  )
}
