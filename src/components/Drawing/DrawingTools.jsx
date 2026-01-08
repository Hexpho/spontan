import ColorPicker from './ColorPicker'
import './Drawing.css'

const DrawingTools = ({
  color,
  brushSize,
  tool,
  onColorChange,
  onBrushSizeChange,
  onToolChange,
  onClear,
  onSave
}) => {
  const colors = [
    '#000000', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500',
    '#800080', '#FFC0CB', '#A52A2A', '#808080'
  ]

  return (
    <div className="drawing-tools">
      <div className="tool-group">
        <label>Tool:</label>
        <div className="tool-buttons">
          <button
            className={`tool-btn ${tool === 'brush' ? 'active' : ''}`}
            onClick={() => onToolChange('brush')}
          >
            Brush
          </button>
          <button
            className={`tool-btn ${tool === 'eraser' ? 'active' : ''}`}
            onClick={() => onToolChange('eraser')}
          >
            Eraser
          </button>
        </div>
      </div>

      <div className="tool-group">
        <label>Brush Size: {brushSize}px</label>
        <input
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => onBrushSizeChange(parseInt(e.target.value))}
          className="brush-size-slider"
        />
      </div>

      <div className="tool-group">
        <label>Color:</label>
        <ColorPicker
          colors={colors}
          selectedColor={color}
          onColorChange={onColorChange}
        />
        <input
          type="color"
          value={color}
          onChange={(e) => onColorChange(e.target.value)}
          className="color-input"
        />
      </div>

      <div className="tool-group">
        <button className="action-btn clear-btn" onClick={onClear}>
          Clear
        </button>
        <button className="action-btn save-btn" onClick={onSave}>
          Save Drawing
        </button>
      </div>
    </div>
  )
}

export default DrawingTools
