import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { formatDate } from '../../utils/dates'
import { MOODS } from './MoodPicker'
import usePhotoStore from '../../store/usePhotoStore'
import { blobToUrl } from '../../utils/imageUtils'

export default function EntryCard({ entry, tripId }) {
  const allPhotos = usePhotoStore((s) => s.photos)
  const [coverUrl, setCoverUrl] = useState(null)

  const coverPhoto = entry.photoIds.length > 0
    ? allPhotos.find((p) => p.id === entry.photoIds[0])
    : null

  useEffect(() => {
    if (!coverPhoto) return
    const url = blobToUrl(coverPhoto.thumbnailBlob || coverPhoto.blob)
    setCoverUrl(url)
    return () => { if (url) URL.revokeObjectURL(url) }
  }, [coverPhoto?.id])

  const mood = MOODS.find((m) => m.value === entry.mood)

  return (
    <Link to={`/trips/${tripId}/journal/${entry.id}`} className="card block hover:shadow-md transition-shadow overflow-hidden">
      {coverUrl && (
        <img src={coverUrl} alt="" className="w-full h-32 object-cover" />
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-stone-400">{formatDate(entry.date)}</p>
            {entry.title && <h3 className="font-semibold text-stone-900 mt-0.5">{entry.title}</h3>}
            {entry.location && <p className="text-xs text-stone-500 flex items-center gap-1"><span>📍</span>{entry.location}</p>}
          </div>
          {mood && <span className="text-xl flex-shrink-0">{mood.emoji}</span>}
        </div>
        {entry.body && (
          <p className="text-sm text-stone-600 mt-2 line-clamp-3">{entry.body}</p>
        )}
        {entry.photoIds.length > 0 && (
          <p className="text-xs text-stone-400 mt-2">📷 {entry.photoIds.length} photo{entry.photoIds.length > 1 ? 's' : ''}</p>
        )}
      </div>
    </Link>
  )
}
