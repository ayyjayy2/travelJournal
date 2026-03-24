import { getDb } from './db'

export async function getAllPhotos() {
  const db = await getDb()
  return db.getAll('photos')
}

export async function savePhoto(photo) {
  const db = await getDb()
  await db.put('photos', photo)
}

export async function deletePhoto(id) {
  const db = await getDb()
  await db.delete('photos', id)
}

export async function deleteManyPhotos(ids) {
  const db = await getDb()
  const tx = db.transaction('photos', 'readwrite')
  await Promise.all(ids.map((id) => tx.store.delete(id)))
  await tx.done
}
