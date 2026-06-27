import { useState } from 'react'

/**
 * Formulario de inicio de sesión
 * Core Financiero - Caja Trujillo
 */
export default function LoginForm({ onSubmit, loading, error }) {
  const [numerodni, setNumerodni] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(numerodni.trim(), password)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="dni">DNI</label>

        <input
          id="dni"
          type="text"
          value={numerodni}
          onChange={(e) => setNumerodni(e.target.value)}
          placeholder="Ingrese su DNI"
          autoFocus
          autoComplete="username"
          maxLength={8}
          required
        />
      </div>

      <div
        className="field"
        style={{ marginTop: 16 }}
      >
        <label htmlFor="pwd">Contraseña</label>

        <input
          id="pwd"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingrese su contraseña"
          autoComplete="current-password"
          required
        />
      </div>

      {error && (
        <div className="alert alert--error">
          {error}
        </div>
      )}

      <button
        className="btn"
        type="submit"
        disabled={loading}
        style={{
          width: '100%',
          marginTop: 22,
          fontWeight: 700,
        }}
      >
        {loading ? 'Ingresando...' : 'Iniciar sesión'}
      </button>
    </form>
  )
}