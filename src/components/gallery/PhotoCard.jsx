import { useEffect, useState } from 'react'
import { blobToUrl } from '../../utils/imageUtils'

const SOURCE_ICONS = {
  journal: '📓',
  food: '🍽️',
  pin: '📍',
  trip_cover: '✈️',
  manual: '📷',
}

export default function PhotoCard({ photo, onClick }) {
  const [url, setUrl] = useState(null)

  useEffect(() => {
    const objUrl = blobToUrl(photo.thumbnailBlob || photo.blob)
    setUrl(objUrl)
    return () => { if (objUrl) URL.revokeObjectURL(objUrl) }
  }, [photo])

  return (
    <div
      onClick={() => onClick?.(photo)}
      className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group bg-stone-100"
    >
      {url ? (
        <img src={url} alt={photo.caption || photo.filename} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-stone-400 text-2xl">🖼️</div>
      )}
      {/* Source badge */}
      <span className="absolute top-1 right-1 text-xs bg-black/40 text-white rounded px-1 py-0.5">
        {SOURCE_ICONS[photo.sourceType] || '📷'}
      </span>
    </div>
  )
}
