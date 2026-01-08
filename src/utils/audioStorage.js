// Utility functions for storing audio in IndexedDB
// Since IndexedDB can store Blobs directly, we'll store the audio as a Blob

export const blobToBase64 = (blob) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

export const base64ToBlob = (base64) => {
  const parts = base64.split(',')
  const contentType = parts[0].match(/:(.*?);/)[1]
  const raw = window.atob(parts[1])
  const rawLength = raw.length
  const uInt8Array = new Uint8Array(rawLength)

  for (let i = 0; i < rawLength; ++i) {
    uInt8Array[i] = raw.charCodeAt(i)
  }

  return new Blob([uInt8Array], { type: contentType })
}

// Convert audio URL (blob URL) to base64 for storage
export const audioUrlToBase64 = async (audioUrl) => {
  if (!audioUrl) return null
  
  try {
    const response = await fetch(audioUrl)
    const blob = await response.blob()
    return await blobToBase64(blob)
  } catch (error) {
    console.error('Error converting audio to base64:', error)
    return null
  }
}

// Convert base64 back to blob URL for playback
export const base64ToAudioUrl = (base64) => {
  if (!base64) return null
  
  try {
    const blob = base64ToBlob(base64)
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Error converting base64 to audio URL:', error)
    return null
  }
}
