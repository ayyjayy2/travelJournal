import { useEffect, useState } from 'react'
import { blobToUrl } from '../../utils/imageUtils'
import { formatDate } from '../../utils/dates'

export default function PhotoLightbox({ photos, startIndex = 0, onClose }) {
  const [idx, setIdx] = useState(startIndex)
  const [url, setUrl] = useState(null)

  const photo = photos[idx]

  useEffect(() => {
    const objUrl = blobToUrl(photo?.blob || photo?.thumbnailBlob)
    setUrl(objUrl)
    return () => { if (objUrl) URL.revokeObjectURL(objUrl) }
  }, [photo])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIdx((i) => Math.min(i + 1, photos.length - 1))
      if (e.key === 'ArrowLeft') setIdx((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [photos, onClose])

  if (!photo) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={onClose}>
      <div className="relative max-w-5xl max-h-screen p-4 flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button onClick={onClose} className="absolute top-2 right-2 text-white/70 hover:text-white text-2xl z-10">✕</button>

        {/* Image */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIdx((i) => Math.max(i - 1, 0))}
            disabled={idx === 0}
            className="text-white/50 hover:text-white text-3xl disabled:opacity-20"
          >‹</button>

          {url ? (
            <img src={url} alt={photo.caption || photo.filename} className="max-h-[80vh] max-w-[80vw] object-contain rounded-lg" />
          ) : (
            <div className="w-64 h-64 flex items-center justify-center text-white/30 text-4xl">🖼️</div>
          )}

          <button
            onClick={() => setIdx((i) => Math.min(i + 1, photos.length - 1))}
            disabled={idx === photos.length - 1}
            className="text-white/50 hover:text-white text-3xl disabled:opacity-20"
          >›</button>
        </div>

        {/* Caption / meta */}
        <div className="mt-3 text-center text-white/70 text-sm">
          {photo.caption && <p className="text-white font-medium">{photo.caption}</p>}
          <p className="text-xs mt-0.5">{photo.filename} · {formatDate(photo.dateTaken?.split('T')[0])}</p>
          <p className="text-xs">{idx + 1} / {photos.length}</p>
        </div>
      </div>
    </div>
  )
}
