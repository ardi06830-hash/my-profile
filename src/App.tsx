import { useState } from 'react'
import { ProfileCard } from './components/profile-card'
import { SunIcon, MoonIcon } from './components/icons'
import './components/profile-card.css'
import './App.css'

function App() {
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="app">
      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
      <ProfileCard
        name="Fan Ardiyansyah"
        bio="2 semester, saya dihina hina saya diam, di bantai laprak saya diam, tapi di uas saya sampaikan SAYA AKAN LAWAN!!"
        skills={['Ya', 'Ndak', 'Tau', 'Kok', 'Tanya', 'Saya']}
        avatarUrl="./vincent.png"
        githubUrl="https://github.com/ardi06830-hash"
      />
    </div>
  )
}

export default App
