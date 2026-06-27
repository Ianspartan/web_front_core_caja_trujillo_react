import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Inbox,
  Gauge,
  FilePlus2,
  Users,
  BadgeCheck,
  AlertTriangle,
  PiggyBank,
} from 'lucide-react'
import { useAuthContext } from '../../context/AuthContext.jsx'
import { puede } from '../../utils/permisos.js'

// Menú principal del Core Financiero - Caja Trujillo
const SECCIONES = [
  {
    titulo: 'Principal',
    items: [{ to: '/dashboard', label: 'Panel Principal', Icon: LayoutDashboard }],
  },
  {
    titulo: 'Gestión de Créditos',
    items: [
      { to: '/solicitudes', label: 'Solicitudes', Icon: Inbox },
      { to: '/scoring', label: 'Evaluación Crediticia', Icon: Gauge },
      { to: '/solicitudes/nueva', label: 'Nueva Solicitud', Icon: FilePlus2 },
      { to: '/solicitudes?estado=6', label: 'Comité de Créditos', Icon: Users, estado: '6' },
      { to: '/solicitudes?estado=2', label: 'Desembolso', Icon: BadgeCheck, estado: '2' },
      { to: '/cartera', label: 'Cartera y Recuperaciones', Icon: AlertTriangle },
    ],
  },
  {
    titulo: 'Recuperaciones',
    accion: 'consultar_mora',
    items: [
      {
        to: '/recuperaciones',
        label: 'Gestión de Mora',
        Icon: AlertTriangle,
      },
    ],
  },
  {
    titulo: 'Captaciones',
    accion: 'ver_ahorros',
    items: [
      {
        to: '/ahorros',
        label: 'Cuentas de Ahorro',
        Icon: PiggyBank,
      },
    ],
  },
]

function esActivo(item, location) {
  const estado = new URLSearchParams(location.search).get('estado')

  if (item.estado) {
    return location.pathname === '/solicitudes' && estado === item.estado
  }

  if (item.to === '/solicitudes') {
    return location.pathname === '/solicitudes' && !estado
  }

  return location.pathname === item.to
}

export default function Sidebar() {
  const location = useLocation()
  const { user } = useAuthContext()

  const visibles = SECCIONES.filter(
    (sec) => !sec.accion || puede(user?.rol, sec.accion)
  )

  return (
    <nav className="sidebar">
      {visibles.map((sec) => (
        <div
          className="sidebar__section"
          key={sec.titulo}
        >
          <p className="sidebar__title">{sec.titulo}</p>

          {sec.items.map(({ to, label, Icon, estado }) => (
            <Link
              key={label}
              to={to}
              className={
                'sidebar__link' +
                (esActivo({ to, estado }, location) ? ' active' : '')
              }
            >
              <Icon size={18} strokeWidth={2.2} />
              {label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
}