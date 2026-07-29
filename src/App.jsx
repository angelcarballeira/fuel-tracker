import { useTheme } from './context/ThemeContext.jsx'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col items-center justify-center gap-4">
      <h1 className="font-[var(--font-display)] text-3xl font-bold text-primary">
        Fuel Tracker
      </h1>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-lg bg-primary text-bg font-medium hover:opacity-90 transition"
      >
        Cambiar a {theme === 'dark' ? 'claro' : 'oscuro'}
      </button>
    </div>
  )
}

export default App