import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDreams } from '../../context/DreamContext'
import DreamBook from './DreamBook'
import SearchBar from '../SearchBar'
import { exportDreams } from '../../utils/export'
import { handleImportClick } from '../../utils/import'
import './Bookshelf.css'

const Bookshelf = () => {
  const { dreams, loading } = useDreams()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({ mood: null, tag: null })

  const filteredDreams = useMemo(() => {
    return dreams.filter(dream => {
      const matchesSearch = !searchTerm || 
        dream.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dream.description?.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesMood = !filters.mood || dream.mood === filters.mood
      
      const matchesTag = !filters.tag || 
        (dream.tags && dream.tags.some(tag => 
          tag.toLowerCase().includes(filters.tag.toLowerCase())
        ))
      
      return matchesSearch && matchesMood && matchesTag
    })
  }, [dreams, searchTerm, filters])

  const handleSearch = (term) => {
    setSearchTerm(term)
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  if (loading) {
    return (
      <div className="bookshelf-container">
        <div className="loading">Loading your dream library...</div>
      </div>
    )
  }

  return (
    <div className="bookshelf-container">
      <div className="library-header">
        <h1 className="library-title">Dream Library</h1>
        <div className="header-actions">
          <button 
            className="action-btn add-dream-btn"
            onClick={() => navigate('/new')}
          >
            + New Dream
          </button>
          <button 
            className="action-btn statistics-btn"
            onClick={() => navigate('/statistics')}
          >
            Statistics
          </button>
          <button 
            className="action-btn export-btn"
            onClick={async () => {
              try {
                await exportDreams()
              } catch (error) {
                alert('Error exporting dreams: ' + error.message)
              }
            }}
          >
            Export
          </button>
          <button 
            className="action-btn import-btn"
            onClick={handleImportClick}
          >
            Import
          </button>
        </div>
      </div>

      <SearchBar 
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        filters={filters}
      />

      {filteredDreams.length === 0 ? (
        <div className="empty-library">
          <p className="empty-message">
            {dreams.length === 0 
              ? "Your dream library is empty. Start by adding your first dream!"
              : "No dreams match your search criteria."}
          </p>
          {dreams.length === 0 && (
            <button 
              className="add-first-dream-btn"
              onClick={() => navigate('/new')}
            >
              Add Your First Dream
            </button>
          )}
        </div>
      ) : (
        <div className="bookshelf">
          <div className="shelf">
            {filteredDreams.map(dream => (
              <DreamBook key={dream.id} dream={dream} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Bookshelf
