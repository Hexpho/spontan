import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDreams } from '../../context/DreamContext'
import { usePageFlip } from '../../hooks/usePageFlip'
import BookPage from './BookPage'
import PageContent from './PageContent'
import './DreamBookOpen.css'

const DreamBookOpen = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getDream, deleteDream } = useDreams()
  const [dream, setDream] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  
  const totalPages = 4
  const { currentPage, isFlipping, flipDirection, nextPage, prevPage, canGoNext, canGoPrev } = usePageFlip(totalPages)

  useEffect(() => {
    loadDream()
  }, [id])

  useEffect(() => {
    setTimeout(() => setIsOpen(true), 100)
  }, [])

  const loadDream = async () => {
    try {
      const dreamData = await getDream(id)
      if (dreamData) {
        setDream(dreamData)
      } else {
        navigate('/')
      }
    } catch (error) {
      console.error('Error loading dream:', error)
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setTimeout(() => navigate('/'), 500)
  }

  const handleNext = () => {
    nextPage()
  }

  const handlePrev = () => {
    prevPage()
  }

  const handleEdit = () => {
    navigate(`/edit/${id}`)
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this dream?')) {
      await deleteDream(id)
      navigate('/')
    }
  }

  if (loading || !dream) {
    return (
      <div className="book-container">
        <div className="loading">Loading dream...</div>
      </div>
    )
  }

  return (
    <div className="book-container">
      <div className={`book-open ${isOpen ? 'opened' : ''}`}>
        <div className="book-left">
          <BookPage 
            pageNumber={currentPage > 0 ? currentPage - 1 : 0}
            isFlipping={isFlipping && flipDirection === 'prev'}
            direction="prev"
          >
            <PageContent 
              dream={dream}
              pageIndex={currentPage > 0 ? currentPage - 1 : 0}
            />
          </BookPage>
        </div>
        <div className="book-right">
          <BookPage 
            pageNumber={currentPage}
            isFlipping={isFlipping && flipDirection === 'next'}
            direction="next"
          >
            <PageContent 
              dream={dream}
              pageIndex={currentPage}
            />
          </BookPage>
        </div>
      </div>

      <div className="book-controls">
        <button 
          className="control-btn prev-btn"
          onClick={handlePrev}
          disabled={!canGoPrev || isFlipping}
        >
          ← Previous
        </button>
        <div className="page-indicator">
          Page {currentPage + 1} of {totalPages}
        </div>
        <button 
          className="control-btn next-btn"
          onClick={handleNext}
          disabled={!canGoNext || isFlipping}
        >
          Next →
        </button>
      </div>

      <div className="book-actions">
        <button className="action-btn edit-btn" onClick={handleEdit}>
          Edit
        </button>
        <button className="action-btn delete-btn" onClick={handleDelete}>
          Delete
        </button>
        <button className="action-btn close-btn" onClick={handleClose}>
          Close Book
        </button>
      </div>
    </div>
  )
}

export default DreamBookOpen
