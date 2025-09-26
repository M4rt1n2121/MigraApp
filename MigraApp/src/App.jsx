import { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Services from './pages/Services'
import Procedures from './pages/Procedures'
import Community from './pages/Community'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [language, setLanguage] = useState('es')

  const renderPage = () => {
    switch(currentPage) {
      case 'services': return <Services language={language} />
      case 'procedures': return <Procedures language={language} />
      case 'community': return <Community language={language} />
      default: return <Home language={language} />
    }
  }

  return (
    <div className="app">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        language={language}
        setLanguage={setLanguage}
      />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App