import { useNavigate } from 'react-router-dom'
import { getBookGradient } from '../../utils/bookColors'
import './DreamBook.css'

const DreamBook = ({ dream }) => {
  const navigate = useNavigate()
  const gradient = getBookGradient(dream.mood)

  const handleClick = () => {
    navigate(`/book/${dream.id}`)
  }

  return (
    <div
      className="dream-book"
      onClick={handleClick}
      style={{ background: gradient }}
    >
      <div className="book-spine">
        <div className="spine-title">{dream.title || 'Untitled Dream'}</div>
        <div className="spine-date">
          {new Date(dream.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          })}
        </div>
      </div>
      <div className="book-cover"></div>
    </div>
  )
}

export default DreamBook
