import { getDb } from './db'

export async function getAllJournalEntries() {
  const db = await getDb()
  return db.getAll('journalEntries')
}

export async function saveJournalEntry(entry) {
  const db = await getDb()
  await db.put('journalEntries', entry)
}

export async function deleteJournalEntry(id) {
  const db = await getDb()
  await db.delete('journalEntries', id)
}
