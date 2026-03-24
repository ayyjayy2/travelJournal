import { getDb } from './db'

export async function getAllTrips() {
  const db = await getDb()
  return db.getAll('trips')
}

export async function saveTrip(trip) {
  const db = await getDb()
  await db.put('trips', trip)
}

export async function deleteTrip(id) {
  const db = await getDb()
  await db.delete('trips', id)
}
