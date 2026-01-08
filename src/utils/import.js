import db from '../services/db'

export const importDreams = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = async (e) => {
      try {
        const dreams = JSON.parse(e.target.result)
        
        if (!Array.isArray(dreams)) {
          throw new Error('Invalid file format')
        }

        // Validate dream structure
        const validDreams = dreams.filter(dream => {
          return dream && typeof dream === 'object'
        })

        if (validDreams.length === 0) {
          throw new Error('No valid dreams found in file')
        }

        // Clear existing dreams or merge (user choice)
        const shouldClear = window.confirm(
          `Import ${validDreams.length} dreams. Do you want to clear existing dreams first?`
        )

        if (shouldClear) {
          await db.dreams.clear()
        }

        // Add dreams to database
        for (const dream of validDreams) {
          // Ensure dates are Date objects
          if (dream.date) {
            dream.date = new Date(dream.date)
          }
          if (dream.createdAt) {
            dream.createdAt = new Date(dream.createdAt)
          }
          if (dream.updatedAt) {
            dream.updatedAt = new Date(dream.updatedAt)
          }
          
          // Generate new ID if importing (to avoid conflicts)
          const originalId = dream.id
          dream.id = crypto.randomUUID()
          
          await db.dreams.add(dream)
        }

        resolve(validDreams.length)
      } catch (error) {
        console.error('Error importing dreams:', error)
        reject(error)
      }
    }

    reader.onerror = () => {
      reject(new Error('Error reading file'))
    }

    reader.readAsText(file)
  })
}

export const handleImportClick = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = async (e) => {
    const file = e.target.files[0]
    if (file) {
      try {
        const count = await importDreams(file)
        alert(`Successfully imported ${count} dreams!`)
        window.location.reload()
      } catch (error) {
        alert(`Error importing dreams: ${error.message}`)
      }
    }
  }
  input.click()
}
