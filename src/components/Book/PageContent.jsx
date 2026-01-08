import DrawingCanvas from '../Drawing/DrawingCanvas'
import VoicePlayer from '../VoiceRecorder/VoicePlayer'

const PageContent = ({ dream, pageIndex }) => {
  const renderContent = () => {
    switch (pageIndex) {
      case 0:
        return (
          <div className="cover-page">
            <h1 className="dream-title">{dream.title || 'Untitled Dream'}</h1>
            <div className="dream-date">
              {new Date(dream.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <div className="mood-indicator">
              <span className="mood-label">Mood:</span>
              <span className={`mood-badge mood-${dream.mood}`}>
                {dream.mood || 'Unknown'}
              </span>
            </div>
          </div>
        )
      
      case 1:
        return (
          <div className="description-page">
            <h2 className="page-heading">The Dream</h2>
            <div className="dream-description">
              {dream.description || 'No description provided.'}
            </div>
          </div>
        )
      
      case 2:
        return (
          <div className="tags-page">
            <h2 className="page-heading">Details</h2>
            <div className="tags-section">
              <h3>Tags</h3>
              {dream.tags && dream.tags.length > 0 ? (
                <div className="tags-list">
                  {dream.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="no-tags">No tags added yet.</p>
              )}
            </div>
            {dream.voice && (
              <div className="voice-section">
                <VoicePlayer voiceBase64={dream.voice} />
              </div>
            )}
            <div className="metadata-section">
              <div className="metadata-item">
                <span className="metadata-label">Created:</span>
                <span className="metadata-value">
                  {new Date(dream.createdAt).toLocaleDateString()}
                </span>
              </div>
              {dream.updatedAt && dream.updatedAt !== dream.createdAt && (
                <div className="metadata-item">
                  <span className="metadata-label">Updated:</span>
                  <span className="metadata-value">
                    {new Date(dream.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )
      
      case 3:
        return (
          <div className="drawing-page">
            <h2 className="page-heading">Visual Memory</h2>
            <DrawingCanvas dream={dream} />
          </div>
        )
      
      default:
        return (
          <div className="blank-page">
            <p>This page is blank.</p>
          </div>
        )
    }
  }

  return renderContent()
}

export default PageContent
