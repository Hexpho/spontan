import { useEffect, useRef } from 'react'
import './BookPage.css'

const InteractiveBookPage = ({ 
  children, 
  pageNumber, 
  isDragging,
  flipProgress,
  flipDirection,
  onStartDrag,
  onDrag,
  onEndDrag,
  getFlipStyle,
  pageRef,
  side // 'left' or 'right'
}) => {
  const cornerRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        onDrag(e)
      }
    }

    const handleMouseUp = () => {
      if (isDragging) {
        onEndDrag()
      }
    }

    const handleTouchMove = (e) => {
      if (isDragging) {
        onDrag(e)
      }
    }

    const handleTouchEnd = () => {
      if (isDragging) {
        onEndDrag()
      }
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('touchend', handleTouchEnd)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [isDragging, onDrag, onEndDrag])

  const showCorner = pageNumber !== undefined
  const canFlipNext = side === 'right'
  const canFlipPrev = side === 'left' && pageNumber > 0

  const handleCornerMouseDown = (e, direction) => {
    if (direction === 'next' && !canFlipNext) return
    if (direction === 'prev' && !canFlipPrev) return
    onStartDrag(e, direction)
  }

  const flipStyle = getFlipStyle ? getFlipStyle() : {}

  return (
    <div 
      ref={pageRef || undefined}
      className={`book-page interactive-page ${isDragging ? 'dragging' : ''}`}
      data-page={pageNumber}
      style={flipStyle}
    >
      {showCorner && (
        <div 
          ref={cornerRef}
          className={`page-corner page-corner-right ${isDragging && flipDirection === 'next' ? 'active' : ''}`}
          onMouseDown={(e) => handleCornerMouseDown(e, 'next')}
          onTouchStart={(e) => handleCornerMouseDown(e, 'next')}
        >
          <div className="corner-shadow"></div>
        </div>
      )}
      
      {side === 'left' && (
        <div 
          className={`page-corner page-corner-left ${isDragging && flipDirection === 'prev' ? 'active' : ''}`}
          onMouseDown={(e) => handleCornerMouseDown(e, 'prev')}
          onTouchStart={(e) => handleCornerMouseDown(e, 'prev')}
        >
          <div className="corner-shadow"></div>
        </div>
      )}

      <div className="page-content">
        {children}
      </div>
      {pageNumber !== undefined && (
        <div className="page-number">{pageNumber + 1}</div>
      )}
    </div>
  )
}

export default InteractiveBookPage
