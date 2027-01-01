import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../ui/Icon'
import { bottomItems } from './navItems'

export default function BottomNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="bottom-nav" aria-label="Menu principal">
      {bottomItems.map((item) => (
        <button
          key={item.to}
          type="button"
          className={`nav-tab${item.matches.includes(pathname) ? ' active' : ''}`}
          aria-current={item.matches.includes(pathname) ? 'page' : undefined}
          onClick={() => navigate(item.to)}
        >
          <Icon name={item.icon} size={22} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}