import { useState, useRef, useEffect } from 'react'
import { base64ToAudioUrl } from '../../utils/audioStorage'
import './VoicePlayer.css'

const VoicePlayer = ({ voiceBase64 }) => {
  const [audioUrl, setAudioUrl] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    if (voiceBase64) {
      const url = base64ToAudioUrl(voiceBase64)
      setAudioUrl(url)
      return () => {
        if (url) {
          URL.revokeObjectURL(url)
        }
      }
    }
  }, [voiceBase64])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnd = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnd)
    audio.addEventListener('pause', () => setIsPlaying(false))
    audio.addEventListener('play', () => setIsPlaying(true))

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnd)
      audio.removeEventListener('pause', () => setIsPlaying(false))
      audio.removeEventListener('play', () => setIsPlaying(true))
    }
  }, [audioUrl])

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
    }
  }

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percent = x / rect.width
    if (audioRef.current) {
      audioRef.current.currentTime = percent * duration
    }
  }

  if (!audioUrl) {
    return null
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="voice-player-container">
      <div className="voice-player-header">
        <h3 className="voice-title">🎤 Voice Memory</h3>
      </div>
      <audio ref={audioRef} src={audioUrl} />
      <div className="voice-player-controls">
        <button
          onClick={handlePlayPause}
          className="voice-play-btn"
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <div className="voice-progress-container">
          <div 
            className="voice-progress-bar"
            onClick={handleSeek}
          >
            <div 
              className="voice-progress-fill"
              style={{ width: `${progress}%` }}
            />
            <div 
              className="voice-progress-handle"
              style={{ left: `${progress}%` }}
            />
          </div>
          <div className="voice-time">
            <span>{formatTime(currentTime)}</span>
            <span>/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VoicePlayer
