import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-surface rounded-xl p-6 w-full max-w-sm flex flex-col gap-4"
      >
        <h1 className="font-(--font-display) text-2xl font-bold text-primary">
          Iniciar sesión
        </h1>

        {error && (
          <p className="text-danger text-sm bg-danger/10 rounded-lg p-2">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-bg rounded-lg py-2 font-medium hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>

        <p className="text-sm text-center">
          ¿No tenés cuenta?{' '}
          <Link to="/signup" className="text-accent font-medium">
            Registrate
          </Link>
        </p>
      </form>
    </div>
  )
}