import { useState, useRef, useEffect, useCallback } from 'react'

export const useDrawing = (canvasRef, initialImage = null) => {
  const [isDrawing, setIsDrawing] = useState(false)
  const [color, setColor] = useState('#000000')
  const [brushSize, setBrushSize] = useState(5)
  const [tool, setTool] = useState('brush')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    if (initialImage) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      }
      img.src = initialImage
    } else {
      // Paper-like background
      ctx.fillStyle = '#fefefe'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Add subtle paper texture lines
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.02)'
      ctx.lineWidth = 1
      for (let i = 0; i < canvas.height; i += 20) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(canvas.width, i)
        ctx.stroke()
      }
    }
  }, [canvasRef, initialImage])

  const startDrawing = useCallback((e) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
  }, [canvasRef])

  const draw = useCallback((e) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineWidth = brushSize
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    if (tool === 'brush') {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = color
      ctx.lineTo(x, y)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(x, y)
    } else if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineTo(x, y)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(x, y)
    }
  }, [isDrawing, canvasRef, brushSize, color, tool])

  const stopDrawing = useCallback(() => {
    setIsDrawing(false)
  }, [])

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    // Paper-like background
    ctx.fillStyle = '#fefefe'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Add subtle paper texture lines
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.02)'
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.height; i += 20) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }
  }, [canvasRef])

  const getImageData = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return null
    return canvas.toDataURL('image/png')
  }, [canvasRef])

  return {
    isDrawing,
    color,
    brushSize,
    tool,
    setColor,
    setBrushSize,
    setTool,
    startDrawing,
    draw,
    stopDrawing,
    clearCanvas,
    getImageData
  }
}
