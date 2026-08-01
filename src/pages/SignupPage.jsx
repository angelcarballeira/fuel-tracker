import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await signUp(email, password)
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-bg text-text flex items-center justify-center p-4">
        <div className="bg-surface rounded-xl p-6 max-w-sm text-center">
          <h1 className="font-(--font-display) text-xl font-bold text-primary mb-2">
            ¡Listo!
          </h1>
          <p>Revisá tu email para confirmar la cuenta antes de iniciar sesión.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg text-text flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-surface rounded-xl p-6 w-full max-w-sm flex flex-col gap-4"
      >
        <h1 className="font-(--font-display) text-2xl font-bold text-primary">
          Crear cuenta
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
          placeholder="Contraseña (mínimo 6 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-bg rounded-lg py-2 font-medium hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? 'Creando...' : 'Crear cuenta'}
        </button>

        <p className="text-sm text-center">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="text-accent font-medium">
            Iniciar sesión
          </Link>
        </p>
      </form>
    </div>
  )
}