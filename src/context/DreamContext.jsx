import { createContext, useContext, useState, useEffect } from 'react'
import db from '../services/db'

const DreamContext = createContext()

export const useDreams = () => {
  const context = useContext(DreamContext)
  if (!context) {
    throw new Error('useDreams must be used within a DreamProvider')
  }
  return context
}

export const DreamProvider = ({ children }) => {
  const [dreams, setDreams] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDreams()
  }, [])

  const loadDreams = async () => {
    try {
      const allDreams = await db.dreams.toArray()
      setDreams(allDreams)
    } catch (error) {
      console.error('Error loading dreams:', error)
    } finally {
      setLoading(false)
    }
  }

  const createDream = async (dreamData) => {
    try {
      const newDream = {
        ...dreamData,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
      await db.dreams.add(newDream)
      await loadDreams()
      return newDream
    } catch (error) {
      console.error('Error creating dream:', error)
      throw error
    }
  }

  const updateDream = async (id, dreamData) => {
    try {
      await db.dreams.update(id, {
        ...dreamData,
        updatedAt: new Date()
      })
      await loadDreams()
    } catch (error) {
      console.error('Error updating dream:', error)
      throw error
    }
  }

  const deleteDream = async (id) => {
    try {
      await db.dreams.delete(id)
      await loadDreams()
    } catch (error) {
      console.error('Error deleting dream:', error)
      throw error
    }
  }

  const getDream = async (id) => {
    try {
      return await db.dreams.get(id)
    } catch (error) {
      console.error('Error getting dream:', error)
      throw error
    }
  }

  const value = {
    dreams,
    loading,
    createDream,
    updateDream,
    deleteDream,
    getDream,
    loadDreams
  }

  return <DreamContext.Provider value={value}>{children}</DreamContext.Provider>
}
