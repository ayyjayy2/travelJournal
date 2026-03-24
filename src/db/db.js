import { openDB } from 'idb'

const DB_NAME = 'traveljournal'
const DB_VERSION = 3

let dbPromise = null

export function getDb() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Trips
        if (!db.objectStoreNames.contains('trips')) {
          db.createObjectStore('trips', { keyPath: 'id' })
        }

        // Journal entries
        if (!db.objectStoreNames.contains('journalEntries')) {
          const je = db.createObjectStore('journalEntries', { keyPath: 'id' })
          je.createIndex('tripId', 'tripId')
          je.createIndex('date', 'date')
        }

        // Photos
        if (!db.objectStoreNames.contains('photos')) {
          const ph = db.createObjectStore('photos', { keyPath: 'id' })
          ph.createIndex('tripId', 'tripId')
          ph.createIndex('sourceType', 'sourceType')
          ph.createIndex('sourceId', 'sourceId')
        }

        // Food entries
        if (!db.objectStoreNames.contains('foodEntries')) {
          const fe = db.createObjectStore('foodEntries', { keyPath: 'id' })
          fe.createIndex('tripId', 'tripId')
          fe.createIndex('countryCode', 'countryCode')
          fe.createIndex('status', 'status')
        }

        // Map pins
        if (!db.objectStoreNames.contains('mapPins')) {
          const mp = db.createObjectStore('mapPins', { keyPath: 'id' })
          mp.createIndex('tripId', 'tripId')
        }

        // Language entries (vocab learned on the trip)
        if (!db.objectStoreNames.contains('languageEntries')) {
          const le = db.createObjectStore('languageEntries', { keyPath: 'id' })
          le.createIndex('tripId', 'tripId')
        }

        // Sync queue — outbox for offline-created data
        if (!db.objectStoreNames.contains('syncQueue')) {
          const sq = db.createObjectStore('syncQueue', { keyPath: 'id' })
          sq.createIndex('status', 'status')
          sq.createIndex('entity', 'entity')
          sq.createIndex('createdAt', 'createdAt')
        }
      },
    })
  }
  return dbPromise
}
