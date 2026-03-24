import { useRef, useState } from 'react'
import { usePhotoUpload } from '../../hooks/usePhotoUpload'

export default function PhotoUploader({ tripId, sourceType, sourceId, onUploaded, compact = false }) {
  const { upload } = usePhotoUpload()
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)

  async function handleFiles(files) {
    if (!files.length) return
    setUploading(true)
    try {
      const photos = await upload({ files, tripId, sourceType, sourceId })
      onUploaded?.(photos)
    } finally {
      setUploading(false)
    }
  }

  function onDrop(e) {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="btn-secondary text-xs"
      >
        {uploading ? 'Uploading…' : '+ Add Photos'}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </button>
    )
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      onClick={() => !uploading && inputRef.current?.click()}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
        dragging
          ? 'border-brand-400 bg-brand-50'
          : 'border-stone-300 hover:border-brand-300 hover:bg-stone-50'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {uploading ? (
        <p className="text-stone-500 text-sm">Uploading photos…</p>
      ) : (
        <>
          <p className="text-3xl mb-2">📷</p>
          <p className="text-stone-600 text-sm font-medium">Drop photos here or click to browse</p>
          <p className="text-stone-400 text-xs mt-1">Photos auto-appear in your gallery</p>
        </>
      )}
    </div>
  )
}
