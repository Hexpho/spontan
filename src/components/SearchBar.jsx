import { useState } from 'react'
import './SearchBar.css'

const SearchBar = ({ onSearch, onFilterChange, filters }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  const handleMoodFilter = (e) => {
    onFilterChange({ ...filters, mood: e.target.value || null })
  }

  const handleTagFilter = (e) => {
    onFilterChange({ ...filters, tag: e.target.value || null })
  }

  return (
    <div className="search-bar">
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Search dreams..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>
      <div className="filters">
        <select
          value={filters.mood || ''}
          onChange={handleMoodFilter}
          className="filter-select"
        >
          <option value="">All Moods</option>
          <option value="happy">Happy</option>
          <option value="sad">Sad</option>
          <option value="anxious">Anxious</option>
          <option value="peaceful">Peaceful</option>
          <option value="excited">Excited</option>
          <option value="confused">Confused</option>
        </select>
        <input
          type="text"
          placeholder="Filter by tag..."
          value={filters.tag || ''}
          onChange={handleTagFilter}
          className="filter-input"
        />
      </div>
    </div>
  )
}

export default SearchBar
