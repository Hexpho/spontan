import { useRef, useEffect } from 'react'
import { useDreams } from '../../context/DreamContext'
import { useDrawing } from '../../hooks/useDrawing'
import DrawingTools from './DrawingTools'
import './Drawing.css'

const DrawingCanvas = ({ dream }) => {
  const canvasRef = useRef(null)
  const { updateDream } = useDreams()
  
  const {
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
  } = useDrawing(canvasRef, dream.drawing)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        canvas.width = container.clientWidth - 40
        canvas.height = Math.min(500, window.innerHeight * 0.5)
      }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  const handleSave = async () => {
    const imageData = getImageData()
    if (imageData) {
      await updateDream(dream.id, { ...dream, drawing: imageData })
      alert('Drawing saved!')
    }
  }

  return (
    <div className="drawing-container">
      <DrawingTools
        color={color}
        brushSize={brushSize}
        tool={tool}
        onColorChange={setColor}
        onBrushSizeChange={setBrushSize}
        onToolChange={setTool}
        onClear={clearCanvas}
        onSave={handleSave}
      />
      <div className="canvas-wrapper paper-wrapper">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={(e) => {
            e.preventDefault()
            const touch = e.touches[0]
            const mouseEvent = new MouseEvent('mousedown', {
              clientX: touch.clientX,
              clientY: touch.clientY
            })
            canvasRef.current.dispatchEvent(mouseEvent)
          }}
          onTouchMove={(e) => {
            e.preventDefault()
            const touch = e.touches[0]
            const mouseEvent = new MouseEvent('mousemove', {
              clientX: touch.clientX,
              clientY: touch.clientY
            })
            canvasRef.current.dispatchEvent(mouseEvent)
          }}
          onTouchEnd={(e) => {
            e.preventDefault()
            const mouseEvent = new MouseEvent('mouseup', {})
            canvasRef.current.dispatchEvent(mouseEvent)
          }}
          className="drawing-canvas paper-canvas"
        />
      </div>
    </div>
  )
}

export default DrawingCanvas
