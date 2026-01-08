import './Drawing.css'

const ColorPicker = ({ colors, selectedColor, onColorChange }) => {
  return (
    <div className="color-picker">
      {colors.map((color) => (
        <button
          key={color}
          className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
          style={{ backgroundColor: color }}
          onClick={() => onColorChange(color)}
          title={color}
        />
      ))}
    </div>
  )
}

export default ColorPicker
