import { useNavigate } from 'react-router-dom'
import { useDreams } from '../context/DreamContext'
import './Statistics.css'

const Statistics = () => {
  const { dreams } = useDreams()
  const navigate = useNavigate()

  const totalDreams = dreams.length

  const moodDistribution = dreams.reduce((acc, dream) => {
    const mood = dream.mood || 'unknown'
    acc[mood] = (acc[mood] || 0) + 1
    return acc
  }, {})

  const allTags = dreams.flatMap(dream => dream.tags || [])
  const tagFrequency = allTags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1
    return acc
  }, {})

  const topTags = Object.entries(tagFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)

  const dreamsWithDrawings = dreams.filter(dream => dream.drawing).length

  const dreamsByMonth = dreams.reduce((acc, dream) => {
    const date = new Date(dream.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    acc[monthKey] = (acc[monthKey] || 0) + 1
    return acc
  }, {})

  const mostActiveMonth = Object.entries(dreamsByMonth)
    .sort((a, b) => b[1] - a[1])[0]

  const getMoodPercentage = (mood) => {
    if (totalDreams === 0) return 0
    return ((moodDistribution[mood] || 0) / totalDreams * 100).toFixed(1)
  }

  if (totalDreams === 0) {
    return (
      <div className="statistics-container">
        <div className="statistics-card">
          <h1 className="statistics-title">Statistics</h1>
          <p className="empty-stats">No dreams recorded yet. Start adding dreams to see statistics!</p>
          <button className="back-btn" onClick={() => navigate('/')}>
            Back to Library
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="statistics-container">
      <div className="statistics-card">
        <h1 className="statistics-title">Dream Statistics</h1>

        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-value">{totalDreams}</div>
            <div className="stat-label">Total Dreams</div>
          </div>

          <div className="stat-box">
            <div className="stat-value">{dreamsWithDrawings}</div>
            <div className="stat-label">Dreams with Drawings</div>
          </div>

          <div className="stat-box">
            <div className="stat-value">{allTags.length}</div>
            <div className="stat-label">Total Tags</div>
          </div>

          <div className="stat-box">
            <div className="stat-value">{Object.keys(moodDistribution).length}</div>
            <div className="stat-label">Different Moods</div>
          </div>
        </div>

        <div className="stat-section">
          <h2 className="section-title">Mood Distribution</h2>
          <div className="mood-chart">
            {Object.entries(moodDistribution).map(([mood, count]) => (
              <div key={mood} className="mood-bar-item">
                <div className="mood-bar-label">
                  <span className="mood-name">{mood}</span>
                  <span className="mood-count">{count} ({getMoodPercentage(mood)}%)</span>
                </div>
                <div className="mood-bar-container">
                  <div
                    className={`mood-bar mood-${mood}`}
                    style={{ width: `${getMoodPercentage(mood)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {topTags.length > 0 && (
          <div className="stat-section">
            <h2 className="section-title">Most Common Tags</h2>
            <div className="tags-list">
              {topTags.map(([tag, count]) => (
                <div key={tag} className="tag-stat-item">
                  <span className="tag-name">{tag}</span>
                  <span className="tag-count">{count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {mostActiveMonth && (
          <div className="stat-section">
            <h2 className="section-title">Most Active Month</h2>
            <div className="month-stat">
              <div className="month-name">
                {new Date(mostActiveMonth[0] + '-01').toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric'
                })}
              </div>
              <div className="month-count">{mostActiveMonth[1]} dreams</div>
            </div>
          </div>
        )}

        <button className="back-btn" onClick={() => navigate('/')}>
          Back to Library
        </button>
      </div>
    </div>
  )
}

export default Statistics
