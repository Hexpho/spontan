import { useState, useRef, useEffect } from 'react'
import './VoiceRecorder.css'

const VoiceRecorder = ({ initialAudio, onAudioChange }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioBlob, setAudioBlob] = useState(null)
  const [audioUrl, setAudioUrl] = useState(initialAudio || null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioDuration, setAudioDuration] = useState(0)
  
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const timerRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(() => {
    if (initialAudio) {
      setAudioUrl(initialAudio)
    }
  }, [initialAudio])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateDuration = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setAudioDuration(audio.duration)
        if (recordingTime === 0) {
          setRecordingTime(Math.floor(audio.duration))
        }
      }
    }

    audio.addEventListener('loadedmetadata', updateDuration)
    if (audio.readyState >= 1) {
      updateDuration()
    }

    return () => {
      audio.removeEventListener('loadedmetadata', updateDuration)
    }
  }, [audioUrl, recordingTime])

  useEffect(() => {
    return () => {
      if (audioUrl && !initialAudio) {
        URL.revokeObjectURL(audioUrl)
      }
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [audioUrl, initialAudio])

  const startRecording = async () => {
    if (isRecording) return // Prevent starting if already recording
    
    try {
      // Clean up existing audio if any
      if (audioRef.current && isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(blob)
        setAudioBlob(blob)
        setAudioUrl(url)
        setAudioDuration(0) // Reset duration, will be calculated from audio
        onAudioChange(url)
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      setAudioDuration(0)

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)
    } catch (error) {
      console.error('Error accessing microphone:', error)
      alert('Could not access microphone. Please check your permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }

  const deleteRecording = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
    // Clean up blob URL if it exists and is different from initial
    if (audioUrl && audioUrl !== initialAudio) {
      URL.revokeObjectURL(audioUrl)
    }
    setAudioUrl(null)
    setAudioBlob(null)
    setRecordingTime(0)
    setAudioDuration(0)
    onAudioChange(null)
  }

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (audioUrl && audioUrl !== initialAudio && audioUrl.startsWith('blob:')) {
        URL.revokeObjectURL(audioUrl)
      }
    }
  }, [audioUrl, initialAudio])

  const handlePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="voice-recorder">
      <div className="voice-recorder-header">
        <label>Voice Message (Optional)</label>
        {audioUrl && (
          <button
            type="button"
            onClick={deleteRecording}
            className="delete-voice-btn"
            title="Delete recording"
          >
            🗑️
          </button>
        )}
      </div>

      {!audioUrl ? (
        <div className="voice-recorder-controls">
          {!isRecording ? (
            <button
              type="button"
              onClick={startRecording}
              className="record-btn"
            >
              <span className="record-icon">🎤</span>
              Start Recording
            </button>
          ) : (
            <div className="recording-active">
              <button
                type="button"
                onClick={stopRecording}
                className="stop-btn"
              >
                <span className="stop-icon">⏹️</span>
                Stop Recording ({formatTime(recordingTime)})
              </button>
              <div className="recording-indicator">
                <span className="pulse-dot"></span>
                Recording...
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="voice-player">
          <audio
            ref={audioRef}
            src={audioUrl}
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            onLoadedMetadata={() => {
              if (audioRef.current && audioRef.current.duration) {
                setAudioDuration(audioRef.current.duration)
              }
            }}
          />
          <button
            type="button"
            onClick={handlePlay}
            className="play-btn"
          >
            {isPlaying ? '⏸️ Pause' : '▶️ Play'}
          </button>
          <div className="audio-info">
            <span className="audio-duration">
              {formatTime(audioDuration || recordingTime)}
            </span>
          </div>
          <button
            type="button"
            onClick={async (e) => {
              if (audioRef.current && isPlaying) {
                audioRef.current.pause()
                setIsPlaying(false)
              }
              deleteRecording()
              // Small delay to ensure cleanup
              setTimeout(() => {
                startRecording()
              }, 100)
            }}
            className="re-record-btn"
          >
            🔄 Re-record
          </button>
        </div>
      )}
    </div>
  )
}

export default VoiceRecorder
