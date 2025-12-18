import { useState, useEffect } from 'react'
import './App.css'
import { ThemeContextProvider } from './contexts/Theme'
import ThemeBtn from './components/ThemeButton'
import Card from './components/Card'

function App() {
  const [themeMode, setThemeMode] = useState('light')

  const darkTheam = () => {
    setThemeMode('dark')
  }

  const lightTheam = () => {
    setThemeMode('light')
  }

  useEffect(() => {
    document.querySelector('html').classList.remove("light", "dark")
    document.querySelector('html').classList.add(themeMode)
  }, [themeMode])

  return (
    <ThemeContextProvider value={{themeMode, darkTheam, lightTheam}}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
              <ThemeBtn />
          </div>
          <div className="w-full max-w-sm mx-auto">
              <Card />
          </div>
        </div>
      </div>
    </ThemeContextProvider>
  )
}

export default App
