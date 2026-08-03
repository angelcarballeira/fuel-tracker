import { useTheme } from '../context/ThemeContext.jsx'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Cambiar tema"
      className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center hover:opacity-80 transition"
    >
      {theme === 'dark' ? (
        // Ícono de sol (mostrar cuando está oscuro, invita a pasar a claro)
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-accent stroke-2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
        </svg>
      ) : (
        // Ícono de luna (mostrar cuando está claro, invita a pasar a oscuro)
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-primary stroke-2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}