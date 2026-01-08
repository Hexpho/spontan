import { useState, useCallback } from 'react'

export const usePageFlip = (totalPages) => {
  const [currentPage, setCurrentPage] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState(null)

  const nextPage = useCallback(() => {
    if (currentPage < totalPages - 1 && !isFlipping) {
      setFlipDirection('next')
      setIsFlipping(true)
      setCurrentPage(prev => prev + 1)
      setTimeout(() => {
        setIsFlipping(false)
        setFlipDirection(null)
      }, 1000)
    }
  }, [currentPage, totalPages, isFlipping])

  const prevPage = useCallback(() => {
    if (currentPage > 0 && !isFlipping) {
      setFlipDirection('prev')
      setIsFlipping(true)
      setCurrentPage(prev => prev - 1)
      setTimeout(() => {
        setIsFlipping(false)
        setFlipDirection(null)
      }, 1000)
    }
  }, [currentPage, isFlipping])

  const goToPage = useCallback((page) => {
    if (page >= 0 && page < totalPages && !isFlipping) {
      const direction = page > currentPage ? 'next' : 'prev'
      setFlipDirection(direction)
      setIsFlipping(true)
      setCurrentPage(page)
      setTimeout(() => {
        setIsFlipping(false)
        setFlipDirection(null)
      }, 1000)
    }
  }, [currentPage, totalPages, isFlipping])

  return {
    currentPage,
    isFlipping,
    flipDirection,
    nextPage,
    prevPage,
    goToPage,
    canGoNext: currentPage < totalPages - 1,
    canGoPrev: currentPage > 0
  }
}
