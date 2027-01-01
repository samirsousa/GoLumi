import { useNavigate } from 'react-router-dom'
import DiagnosisCard from '../components/diagnosis/DiagnosisCard'
import ContestSwitch from '../components/layout/ContestSwitch'
import LegalLinks from '../components/layout/LegalLinks'
import ReportsCard from '../components/layout/ReportsCard'
import LumiAvatar from '../components/lumi/LumiAvatar'
import BackupCard from '../components/profile/BackupCard'
import ReminderCard from '../components/profile/ReminderCard'
import Icon, { type IconName } from '../components/ui/Icon'
import { achievements } from '../data/achievements'
import { useGameStore } from '../store/useGameStore'
import { useIntroStore } from '../store/useIntroStore'
import { useLumiStore } from '../store/useLumiStore'

export default function ProfilePage() {
  const navigate = useNavigate()
  const replayIntro = useIntroStore((s) => s.replay)
  const resetLumi = useLumiStore((s) => s.reset)
  const {
    userName,
    careerId,
    streak,
    isPro,
    answeredTotal,
    correctTotal,
    bestLawStreak,
    mockHistory,
    soundEnabled,
    toggleSound,
    resetProgress,
  } = useGameStore()

  const last = mockHistory.filter((h) => h.full && h.careerId === careerId).at(-1)
  const stats = [
    { value: answeredTotal > 0 ? `${Math.round((correctTotal / answeredTotal) * 100)}%` : '–', label: 'de acerto' },
    { value: answeredTotal.toLocaleString('pt-BR'), label: 'questões respondidas' },
    { value: last ? `${last.score} de ${last.total}` : '–', label: 'no último simulado completo' },
    { value: String(streak), label: streak === 1 ? 'dia seguido' : 'dias seguidos' },
  ]

  // Apaga o progresso salvo neste aparelho. Tema e som ficam.
  function eraseProgress() {
    const ok = window.confirm(
      'Apagar todo o seu progresso neste aparelho? XP, ofensiva, compras e escolhas da Lumi voltam ao início, e a abertura aparece de novo. Não dá para desfazer.',
    )
    if (!ok) return
    resetProgress()
    resetLumi()
    navigate('/')
  }

  const links: { icon: IconName; label: string; go: () => void }[] = [
    { icon: 'shirt', label: 'Mudar o visual da Lumi', go: () => navigate('/loja') },
    { icon: 'trophy', label: 'Ligas e meta da semana', go: () => navigate('/ligas') },
    { icon: 'users', label: 'Comunidade', go: () => navigate('/comunidade') },
    { icon: 'route', label: 'Conhecer o GoLumi', go: () => navigate('/conhecer') },
    {
      icon: 'replay',
      label: 'Rever a abertura',
      go: () => {
        navigate('/')
        replayIntro()
      },
    },
  ]

  return (
    <section className="app-screen active" id="screen-profile" aria-label="Perfil e desempenho">
      <header className="profile-head">
        <div className="profile-lumi">
          <LumiAvatar alt="Sua Lumi" />
        </div>
        <div>
          <h1>{userName}</h1>
          <p>{isPro ? 'Plano Pro' : 'Plano grátis'}</p>
        </div>
      </header>

      <dl className="stat-strip">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <ContestSwitch />
      <DiagnosisCard />

      <section className="panel">
        <h2>Conquistas</h2>
        {achievements.map((a) => {
          const { type, goal } = a.progress
          const current = Math.min(type === 'streak' ? streak : bestLawStreak, goal)
          return (
            <div key={a.id}>
              <div className="score-top">
                <span>{a.title}</span>
                <span>{current >= goal ? 'Conquistada' : `${current} de ${goal}`}</span>
              </div>
              <div className="score-track">
                <div className="score-fill" style={{ width: `${(current / goal) * 100}%` }} />
              </div>
              <p className="diagnosis-detail">{a.desc}</p>
            </div>
          )
        })}
      </section>

      <ReportsCard />
      <div className="two-up">
        <ReminderCard />
        <BackupCard />
      </div>

      <section className="panel">
        <h2>Mais opções</h2>
        <ul className="link-list">
          {links.map((l) => (
            <li key={l.label}>
              <button type="button" onClick={l.go}>
                <Icon name={l.icon} />
                <span>{l.label}</span>
                <Icon name="chevron" size={18} />
              </button>
            </li>
          ))}
          <li>
            <button type="button" aria-pressed={soundEnabled} onClick={toggleSound}>
              <Icon name={soundEnabled ? 'volume' : 'mute'} />
              <span>Sons e vibração</span>
              <small>{soundEnabled ? 'Ligados' : 'Desligados'}</small>
            </button>
          </li>
          <li>
            <button type="button" className="danger" onClick={eraseProgress}>
              <Icon name="trash" />
              <span>Apagar meu progresso</span>
            </button>
          </li>
        </ul>
      </section>
      <LegalLinks />
    </section>
  )
}
