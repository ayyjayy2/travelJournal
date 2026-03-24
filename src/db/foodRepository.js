import { getDb } from './db'

export async function getAllFoodEntries() {
  const db = await getDb()
  return db.getAll('foodEntries')
}

export async function saveFoodEntry(entry) {
  const db = await getDb()
  await db.put('foodEntries', entry)
}

export async function deleteFoodEntry(id) {
  const db = await getDb()
  await db.delete('foodEntries', id)
}
