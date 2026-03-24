import { processImage } from '../utils/imageUtils'
import usePhotoStore from '../store/usePhotoStore'

export function usePhotoUpload() {
  const addPhoto = usePhotoStore((s) => s.addPhoto)

  async function upload({ files, tripId, sourceType, sourceId }) {
    const results = []
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue
      const { blob, thumbnail } = await processImage(file)
      const photo = await addPhoto({
        tripId,
        sourceType,
        sourceId,
        blob,
        thumbnail,
        filename: file.name,
        mimeType: file.type,
      })
      results.push(photo)
    }
    return results
  }

  return { upload }
}
