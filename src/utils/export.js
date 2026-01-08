import db from '../services/db'

export const exportDreams = async () => {
  try {
    const dreams = await db.dreams.toArray()
    const dataStr = JSON.stringify(dreams, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `dream-library-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    return true
  } catch (error) {
    console.error('Error exporting dreams:', error)
    throw error
  }
}
