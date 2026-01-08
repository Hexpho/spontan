const moodColors = {
  happy: { primary: '#8B6F47', secondary: '#6B5233', accent: '#A67C52', leather: '#7A5A3A' },
  sad: { primary: '#5A5A5A', secondary: '#4A4A4A', accent: '#6B6B6B', leather: '#4D4D4D' },
  anxious: { primary: '#6B4A3A', secondary: '#5A3A2A', accent: '#7A5A4A', leather: '#5A3A2A' },
  peaceful: { primary: '#6B7A5A', secondary: '#5A6A4A', accent: '#7A8A6A', leather: '#5A6A4A' },
  excited: { primary: '#8B7A4A', secondary: '#7A6A3A', accent: '#9A8A5A', leather: '#7A6A3A' },
  confused: { primary: '#7A8B6A', secondary: '#6A7A5A', accent: '#8A9A7A', leather: '#6A7A5A' },
  default: { primary: '#6B5A4A', secondary: '#5A4A3A', accent: '#7A6A5A', leather: '#5A4A3A' }
}

export const getBookColor = (mood) => {
  return moodColors[mood] || moodColors.default
}

export const getBookGradient = (mood) => {
  const colors = getBookColor(mood)
  return `linear-gradient(135deg, 
    ${colors.leather} 0%, 
    ${colors.primary} 30%, 
    ${colors.secondary} 70%, 
    ${colors.leather} 100%)`
}
