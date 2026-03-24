import { useState } from 'react'
import PhotoCard from './PhotoCard'
import PhotoLightbox from './PhotoLightbox'

export default function PhotoGrid({ photos, emptyMessage = 'No photos yet' }) {
  const [lightboxIdx, setLightboxIdx] = useState(null)

  if (!photos.length) {
    return (
      <div className="text-center py-16 text-stone-400">
        <p className="text-4xl mb-3">📷</p>
        <p className="text-sm">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
        {photos.map((photo, i) => (
          <PhotoCard key={photo.id} photo={photo} onClick={() => setLightboxIdx(i)} />
        ))}
      </div>
      {lightboxIdx !== null && (
        <PhotoLightbox
          photos={photos}
          startIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </>
  )
}
