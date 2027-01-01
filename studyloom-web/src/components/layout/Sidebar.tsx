import { useLocation, useNavigate } from 'react-router-dom'
import { useGameStore } from '../../store/useGameStore'
import { pressable } from '../../utils/a11y'
import Brand from '../ui/Brand'
import Icon from '../ui/Icon'
import { sidebarItems } from './navItems'

export default function Sidebar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { theme, toggleTheme, soundEnabled, toggleSound, streak, totalXp } = useGameStore()

  return (
    <aside className="left-sidebar" aria-label="Menu principal">
      <div className="sidebar-brand" {...pressable(() => navigate('/'), 'GoLumi, ir para a Trilha')}>
        <Brand />
      </div>

      <nav className="sidebar-nav-list">
        {sidebarItems.map((group) => (
          <div key={group[0].to}>
            {group.map((item) => {
              const active = item.matches.includes(pathname)
              return (
                <button
                  key={item.to}
                  type="button"
                  className={['sidebar-nav-btn', item.className, active && 'active'].filter(Boolean).join(' ')}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => navigate(item.to)}
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-stats">
          <span>
            <Icon name="flame" size={18} /> {streak} {streak === 1 ? 'dia' : 'dias'}
          </span>
          <span>
            <Icon name="bolt" size={18} /> {totalXp.toLocaleString('pt-BR')} XP
          </span>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
          title={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label="Sons e vibração"
          title={soundEnabled ? 'Desligar sons e vibração' : 'Ligar sons e vibração'}
        >
          <Icon name={soundEnabled ? 'volume' : 'mute'} />
        </button>
      </div>
    </aside>
  )
}
