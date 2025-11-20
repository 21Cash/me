import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [age, setAge] = useState(0)

  useEffect(() => {
    // Date of birth: Oct 12, 2004
    const birthDate = new Date(2004, 9, 12) // Month is 0-indexed
    
    const calculateAge = () => {
      const now = new Date()
      const diff = now - birthDate
      const ageInYears = diff / (1000 * 60 * 60 * 24 * 365.25)
      setAge(ageInYears)
    }

    calculateAge()
    const interval = setInterval(calculateAge, 100) // Update every 100ms for smooth counter

    return () => clearInterval(interval)
  }, [])

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Top bar with theme toggle */}
      <header className="top-bar">
        <div className="theme-toggle-container">
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="main-content">
        {/* Greeting */}
        <section className="greeting">
          <h1>Hii, I'm 21Cash</h1>
        </section>

        {/* Age counter */}
        <section className="age-counter">
          <p className="counter-text">
            On Earth since <span className="counter-value">{age.toFixed(9)}</span> years
          </p>
        </section>

        {/* Work Experience */}
        <section className="work-experience">
          <h2>Work Experience</h2>
          <div className="experience-item">
            <div className="experience-header">
              <h3>Software Engineering Intern</h3>
              <span className="duration">May 2025 - August 2025</span>
            </div>
            <div className="experience-details">
              <p className="company">Google</p>
              <p className="location">📍 Bangalore</p>
              <p className="org">Organization: Core</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
