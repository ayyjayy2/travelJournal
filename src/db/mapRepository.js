import { getDb } from './db'

export async function getAllMapPins() {
  const db = await getDb()
  return db.getAll('mapPins')
}

export async function saveMapPin(pin) {
  const db = await getDb()
  await db.put('mapPins', pin)
}

export async function deleteMapPin(id) {
  const db = await getDb()
  await db.delete('mapPins', id)
}
