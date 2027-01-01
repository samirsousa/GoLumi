import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../../store/useGameStore'
import { pressable } from '../../utils/a11y'
import Brand from '../ui/Brand'
import Icon from '../ui/Icon'

export default function MobileHeader() {
  const navigate = useNavigate()
  const { streak, totalXp, theme, toggleTheme } = useGameStore()

  return (
    <header className="mobile-top-header">
      <div style={{ cursor: 'pointer' }} {...pressable(() => navigate('/'), 'GoLumi, ir para a Trilha')}>
        <Brand />
      </div>
      <div className="sidebar-stats">
        <span aria-label={`${streak} dias de ofensiva`}>
          <Icon name="flame" size={18} /> {streak}
        </span>
        <span aria-label={`${totalXp} XP`}>
          <Icon name="bolt" size={18} /> {totalXp.toLocaleString('pt-BR')}
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </div>
    </header>
  )
}
