import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DreamProvider } from './context/DreamContext'
import Bookshelf from './components/Library/Bookshelf'
import DreamBookOpen from './components/Book/DreamBookOpen'
import DreamEntryForm from './components/DreamEntry/DreamEntryForm'
import Statistics from './components/Statistics'

function App() {
  return (
    <DreamProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Bookshelf />} />
          <Route path="/book/:id" element={<DreamBookOpen />} />
          <Route path="/new" element={<DreamEntryForm />} />
          <Route path="/edit/:id" element={<DreamEntryForm />} />
          <Route path="/statistics" element={<Statistics />} />
        </Routes>
      </Router>
    </DreamProvider>
  )
}

export default App
