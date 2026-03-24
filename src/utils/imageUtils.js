const MAX_DIM = 1600
const THUMB_DIM = 300

function resizeBlob(file, maxDim) {
  return new Promise((resolve) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      let { width, height } = img
      if (width <= maxDim && height <= maxDim) {
        resolve(file)
        return
      }
      const ratio = Math.min(maxDim / width, maxDim / height)
      width = Math.round(width * ratio)
      height = Math.round(height * ratio)
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)
      canvas.toBlob((blob) => resolve(blob), file.type || 'image/jpeg', 0.88)
    }
    img.src = url
  })
}

export async function processImage(file) {
  const blob = await resizeBlob(file, MAX_DIM)
  const thumbnail = await resizeBlob(file, THUMB_DIM)
  return { blob, thumbnail }
}

export function blobToUrl(blob) {
  if (!blob) return null
  return URL.createObjectURL(blob)
}
