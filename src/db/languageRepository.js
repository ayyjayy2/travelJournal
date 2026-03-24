import { getDb } from './db'

export async function getAllLanguageEntries() {
  const db = await getDb()
  return db.getAll('languageEntries')
}

export async function saveLanguageEntry(entry) {
  const db = await getDb()
  await db.put('languageEntries', entry)
}

export async function deleteLanguageEntry(id) {
  const db = await getDb()
  await db.delete('languageEntries', id)
}
