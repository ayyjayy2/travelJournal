import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useDb } from './hooks/useDb'
import ErrorBoundary from './components/ErrorBoundary'

import AppShell from './components/layout/AppShell'
import Home from './pages/Home'
import NewTrip from './pages/NewTrip'
import TripDetail from './pages/TripDetail'
import Journal from './pages/Journal'
import NewJournalEntry from './pages/NewJournalEntry'
import JournalEntry from './pages/JournalEntry'
import MapRegions from './pages/MapRegions'
import MapPins from './pages/MapPins'
import Gallery from './pages/Gallery'
import Foods from './pages/Foods'
import FoodDiary from './pages/FoodDiary'
import Language from './pages/Language'

function AppRoutes() {
  const { isReady, error } = useDb()

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-center p-6">
        <div>
          <p className="text-4xl mb-4">⚠️</p>
          <p className="text-stone-700 font-medium">Couldn't load your data</p>
          <p className="text-stone-500 text-sm mt-1">{error.message}</p>
        </div>
      </div>
    )
  }

  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-4xl animate-pulse">✈️</p>
          <p className="text-stone-400 text-sm mt-3">Loading your journal…</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="trips/new" element={<NewTrip />} />
        <Route path="trips/:tripId" element={<TripDetail />} />
        <Route path="trips/:tripId/journal" element={<Journal />} />
        <Route path="trips/:tripId/journal/new" element={<NewJournalEntry />} />
        <Route path="trips/:tripId/journal/:entryId" element={<JournalEntry />} />
        <Route path="trips/:tripId/map/pins" element={<MapPins />} />
        <Route path="trips/:tripId/foods" element={<Foods />} />
        <Route path="trips/:tripId/language" element={<Language />} />
        <Route path="map/regions" element={<MapRegions />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="foods/diary" element={<FoodDiary />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  )
}
