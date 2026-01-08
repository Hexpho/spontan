import { useState, useCallback, useRef } from 'react'

export const useInteractivePageFlip = (totalPages) => {
  const [currentPage, setCurrentPage] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [flipProgress, setFlipProgress] = useState(0) // 0 to 1
  const [flipDirection, setFlipDirection] = useState(null) // 'next' or 'prev'
  const dragStartRef = useRef({ x: 0, y: 0 })
  const pageRef = useRef(null)

  const startDrag = useCallback((e, direction) => {
    if (direction === 'next' && currentPage >= totalPages - 1) return
    if (direction === 'prev' && currentPage <= 0) return

    setIsDragging(true)
    setFlipDirection(direction)
    setFlipProgress(0)

    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY

    dragStartRef.current = {
      x: clientX,
      y: clientY,
      startTime: Date.now()
    }

    e.preventDefault()
  }, [currentPage, totalPages])

  const onDrag = useCallback((e) => {
    if (!isDragging) return

    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY

    const pageElement = pageRef.current
    if (!pageElement) return

    const rect = pageElement.getBoundingClientRect()
    const pageWidth = rect.width
    const pageHeight = rect.height

    let progress = 0

    if (flipDirection === 'next') {
      // Drag from top-right corner - calculate based on horizontal movement
      const cornerX = rect.right
      const cornerY = rect.top
      const deltaX = Math.max(0, cornerX - clientX) // How far left we've dragged
      const deltaY = Math.max(0, clientY - cornerY) // How far down we've dragged
      
      // Use a combination of horizontal and vertical movement
      const horizontalProgress = Math.min(deltaX / (pageWidth * 0.8), 1)
      const verticalProgress = Math.min(deltaY / (pageHeight * 0.3), 1)
      progress = Math.min((horizontalProgress * 0.7 + verticalProgress * 0.3), 1)
    } else {
      // Drag from top-left corner
      const cornerX = rect.left
      const cornerY = rect.top
      const deltaX = Math.max(0, clientX - cornerX) // How far right we've dragged
      const deltaY = Math.max(0, clientY - cornerY) // How far down we've dragged
      
      const horizontalProgress = Math.min(deltaX / (pageWidth * 0.8), 1)
      const verticalProgress = Math.min(deltaY / (pageHeight * 0.3), 1)
      progress = Math.min((horizontalProgress * 0.7 + verticalProgress * 0.3), 1)
    }

    setFlipProgress(progress)
  }, [isDragging, flipDirection])

  const endDrag = useCallback(() => {
    if (!isDragging) return

    const threshold = 0.3 // 30% progress needed to flip

    if (flipProgress > threshold) {
      // Complete the flip
      if (flipDirection === 'next') {
        setCurrentPage(prev => Math.min(prev + 1, totalPages - 1))
      } else {
        setCurrentPage(prev => Math.max(prev - 1, 0))
      }
      // Animate to completion
      setFlipProgress(1)
      setTimeout(() => {
        setFlipProgress(0)
        setIsDragging(false)
        setFlipDirection(null)
      }, 300)
    } else {
      // Snap back
      setFlipProgress(0)
      setTimeout(() => {
        setIsDragging(false)
        setFlipDirection(null)
      }, 200)
    }
  }, [isDragging, flipProgress, flipDirection, totalPages])

  const getFlipStyle = useCallback(() => {
    if (!isDragging || flipProgress === 0) {
      return {
        transform: 'perspective(2000px) rotateY(0deg)',
        transformOrigin: flipDirection === 'next' ? 'top right' : 'top left',
        transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.15)'
      }
    }

    // More realistic page flip with curved effect
    const rotateY = flipDirection === 'next' 
      ? -180 * flipProgress 
      : 180 * flipProgress

    // Scale decreases as page flips (gets thinner)
    const scaleX = 1 - (flipProgress * 0.4)
    
    // Page moves back in 3D space
    const translateZ = -80 * flipProgress
    
    // Add slight vertical movement for realism
    const translateY = flipProgress * 10

    // Dynamic shadow that follows the page
    const shadowX = flipDirection === 'next' ? -20 * flipProgress : 20 * flipProgress
    const shadowBlur = 30 + (flipProgress * 40)
    const shadowOpacity = 0.2 + (flipProgress * 0.3)

    return {
      transform: `perspective(2000px) rotateY(${rotateY}deg) scaleX(${scaleX}) translateZ(${translateZ}px) translateY(${translateY}px)`,
      transformOrigin: flipDirection === 'next' ? 'top right' : 'top left',
      transition: 'none',
      zIndex: isDragging ? 10 : 1,
      boxShadow: `${shadowX}px 10px ${shadowBlur}px rgba(0, 0, 0, ${shadowOpacity})`
    }
  }, [isDragging, flipProgress, flipDirection])

  return {
    currentPage,
    isDragging,
    flipProgress,
    flipDirection,
    startDrag,
    onDrag,
    endDrag,
    getFlipStyle,
    pageRef,
    canGoNext: currentPage < totalPages - 1,
    canGoPrev: currentPage > 0
  }
}
