import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDreams } from '../../context/DreamContext'
import DrawingCanvasStandalone from '../Drawing/DrawingCanvasStandalone'
import VoiceRecorder from '../VoiceRecorder/VoiceRecorder'
import { audioUrlToBase64, base64ToAudioUrl } from '../../utils/audioStorage'
import './DreamEntryForm.css'

const DreamEntryForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { createDream, updateDream, getDream } = useDreams()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    mood: 'peaceful',
    tags: [],
    drawing: null,
    voice: null
  })
  const [tagInput, setTagInput] = useState('')
  const [showDrawing, setShowDrawing] = useState(false)
  const [voiceAudioUrl, setVoiceAudioUrl] = useState(null)
  const [originalVoiceBase64, setOriginalVoiceBase64] = useState(null)
  const [isNewVoiceRecording, setIsNewVoiceRecording] = useState(false)
  const initialAudioUrlRef = useRef(null)

  useEffect(() => {
    if (id) {
      loadDream()
    }
    
    // Cleanup on unmount
    return () => {
      if (initialAudioUrlRef.current) {
        URL.revokeObjectURL(initialAudioUrlRef.current)
      }
      if (voiceAudioUrl && isNewVoiceRecording && voiceAudioUrl.startsWith('blob:')) {
        URL.revokeObjectURL(voiceAudioUrl)
      }
    }
  }, [id])

  const loadDream = async () => {
    try {
      const dream = await getDream(id)
      if (dream) {
        const voiceUrl = dream.voice ? base64ToAudioUrl(dream.voice) : null
        // Clean up previous initial audio URL if exists
        if (initialAudioUrlRef.current) {
          URL.revokeObjectURL(initialAudioUrlRef.current)
        }
        initialAudioUrlRef.current = voiceUrl
        setFormData({
          title: dream.title || '',
          description: dream.description || '',
          date: dream.date ? new Date(dream.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          mood: dream.mood || 'peaceful',
          tags: dream.tags || [],
          drawing: dream.drawing || null,
          voice: dream.voice || null
        })
        setVoiceAudioUrl(voiceUrl)
        setOriginalVoiceBase64(dream.voice || null)
        setIsNewVoiceRecording(false)
        if (dream.drawing) {
          setShowDrawing(true)
        }
      }
    } catch (error) {
      console.error('Error loading dream:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()]
        }))
      }
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Convert audio URL to base64 for storage
      let voiceBase64 = originalVoiceBase64 // Default to original
      
      if (!voiceAudioUrl) {
        // Voice was deleted
        voiceBase64 = null
      } else if (isNewVoiceRecording && voiceAudioUrl) {
        // New recording - convert to base64
        voiceBase64 = await audioUrlToBase64(voiceAudioUrl)
      } else {
        // Keep the original base64 if voice wasn't changed
        voiceBase64 = originalVoiceBase64
      }

      const dreamData = {
        title: formData.title || 'Untitled Dream',
        description: formData.description,
        date: new Date(formData.date),
        mood: formData.mood,
        tags: formData.tags,
        drawing: formData.drawing,
        voice: voiceBase64
      }

      if (id) {
        await updateDream(id, dreamData)
      } else {
        await createDream(dreamData)
      }
      
      navigate('/')
    } catch (error) {
      console.error('Error saving dream:', error)
      alert('Error saving dream. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVoiceChange = (audioUrl) => {
    setVoiceAudioUrl(audioUrl)
    if (audioUrl === null) {
      // Voice was deleted
      setIsNewVoiceRecording(false)
      setOriginalVoiceBase64(null)
    } else {
      // New recording
      setIsNewVoiceRecording(true)
    }
    // Don't convert to base64 here, do it on submit
  }

  return (
    <div className="entry-form-container">
      <div className="entry-form-card">
        <h1 className="form-title">
          {id ? 'Edit Dream' : 'New Dream'}
        </h1>

        <form onSubmit={handleSubmit} className="dream-form">
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter dream title..."
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="mood">Mood</label>
            <select
              id="mood"
              name="mood"
              value={formData.mood}
              onChange={handleChange}
              className="form-select"
            >
              <option value="happy">Happy</option>
              <option value="sad">Sad</option>
              <option value="anxious">Anxious</option>
              <option value="peaceful">Peaceful</option>
              <option value="excited">Excited</option>
              <option value="confused">Confused</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your dream..."
              rows="10"
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input
              type="text"
              id="tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleAddTag}
              placeholder="Type a tag and press Enter..."
              className="form-input"
            />
            {formData.tags.length > 0 && (
              <div className="tags-display">
                {formData.tags.map((tag, index) => (
                  <span key={index} className="tag-item">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="tag-remove"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <div className="drawing-section-header">
              <label>Drawing (Optional)</label>
              <button
                type="button"
                onClick={() => setShowDrawing(!showDrawing)}
                className="toggle-drawing-btn"
              >
                {showDrawing ? 'Hide Drawing' : 'Add Drawing'}
              </button>
            </div>
            {showDrawing && (
              <div className="drawing-section">
                <DrawingCanvasStandalone
                  initialImage={formData.drawing}
                  onDrawingChange={(imageData) => {
                    setFormData(prev => ({ ...prev, drawing: imageData }))
                  }}
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <VoiceRecorder
              initialAudio={voiceAudioUrl}
              onAudioChange={handleVoiceChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn btn-cancel"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-submit"
            >
              {loading ? 'Saving...' : id ? 'Update Dream' : 'Save Dream'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DreamEntryForm
