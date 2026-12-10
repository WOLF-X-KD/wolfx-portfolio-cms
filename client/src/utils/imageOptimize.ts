const MAX_DIMENSION = 1920
const SKIP_OPTIMIZE_BYTES = 350 * 1024 // Keep crisp small assets untouched

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Failed to decode image'))
    img.src = url
  })
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality)
  })
}

function replaceExtension(fileName: string, newExt: string): string {
  const dotIdx = fileName.lastIndexOf('.')
  const base = dotIdx > 0 ? fileName.slice(0, dotIdx) : fileName
  return `${base}.${newExt}`
}

export async function optimizeProjectImage(file: File): Promise<File> {
  // Keep animated GIFs and compact screenshots untouched
  if (file.type === 'image/gif' || file.size <= SKIP_OPTIMIZE_BYTES) {
    return file
  }

  const objectUrl = URL.createObjectURL(file)
  try {
    const img = await loadImage(objectUrl)
    const { naturalWidth, naturalHeight } = img
    if (!naturalWidth || !naturalHeight) {
      return file
    }

    const scale = Math.min(1, MAX_DIMENSION / Math.max(naturalWidth, naturalHeight))
    const targetWidth = Math.max(1, Math.round(naturalWidth * scale))
    const targetHeight = Math.max(1, Math.round(naturalHeight * scale))

    const canvas = document.createElement('canvas')
    canvas.width = targetWidth
    canvas.height = targetHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      return file
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

    const webpBlob = await canvasToBlob(canvas, 'image/webp', 0.86)
    if (webpBlob && webpBlob.type === 'image/webp' && webpBlob.size < file.size) {
      return new File([webpBlob], replaceExtension(file.name, 'webp'), {
        type: 'image/webp',
        lastModified: Date.now(),
      })
    }

    const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', 0.86)
    if (jpegBlob && jpegBlob.size < file.size) {
      return new File([jpegBlob], replaceExtension(file.name, 'jpg'), {
        type: 'image/jpeg',
        lastModified: Date.now(),
      })
    }

    return file
  } catch {
    return file
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

export async function optimizeProjectImages(files: File[]): Promise<File[]> {
  return Promise.all(files.map((file) => optimizeProjectImage(file)))
}
