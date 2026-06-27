import { LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'
import Logo from '../ui/Logo.jsx'

export default function Navbar() {
  const { user, cerrarSesion } = useAuth()

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <Logo size={40} variant="light" />
      </div>

      <div className="navbar__user">
        {user && (
          <span>
            Bienvenido, <strong>{user.nombre}</strong> | {user.rol} | Agencia {user.codagencia}
          </span>
        )}

        <button
          className="navbar__logout"
          onClick={cerrarSesion}
          title="Cerrar sesión"
        >
          <LogOut
            size={16}
            strokeWidth={2.3}
            style={{ verticalAlign: '-3px', marginRight: 6 }}
          />
          Cerrar sesión
        </button>
      </div>
    </header>
  )
}