import { useEffect, useState } from 'react'
import { getAllTrips } from '../db/tripRepository'
import { getAllJournalEntries } from '../db/journalRepository'
import { getAllPhotos } from '../db/photoRepository'
import { getAllFoodEntries } from '../db/foodRepository'
import { getAllMapPins } from '../db/mapRepository'
import { getAllLanguageEntries } from '../db/languageRepository'
import useTripStore from '../store/useTripStore'
import useJournalStore from '../store/useJournalStore'
import usePhotoStore from '../store/usePhotoStore'
import useFoodStore from '../store/useFoodStore'
import useMapStore from '../store/useMapStore'
import useLanguageStore from '../store/useLanguageStore'

export function useDb() {
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function hydrate() {
      try {
        const [trips, entries, photos, foods, pins, langEntries] = await Promise.all([
          getAllTrips(),
          getAllJournalEntries(),
          getAllPhotos(),
          getAllFoodEntries(),
          getAllMapPins(),
          getAllLanguageEntries(),
        ])
        useTripStore.getState().hydrate(trips)
        useJournalStore.getState().hydrate(entries)
        usePhotoStore.getState().hydrate(photos)
        useFoodStore.getState().hydrate(foods)
        useMapStore.getState().hydrate(pins)
        useLanguageStore.getState().hydrate(langEntries)
        setIsReady(true)
      } catch (err) {
        console.error('DB hydration failed', err)
        setError(err)
      }
    }
    hydrate()
  }, [])

  return { isReady, error }
}
