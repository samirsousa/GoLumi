import { useNavigate } from 'react-router-dom'
import { LEAGUE_NAME } from '../../data/league'
import { useFeedback } from '../../hooks/useFeedback'
import { useLeague } from '../../hooks/useLeague'
import { useGameStore } from '../../store/useGameStore'
import { useLumiPush } from '../../store/useLumiPush'
import WeekGoal from '../layout/WeekGoal'
import Icon from '../ui/Icon'

// Meta do dia, ofensiva, semana e o baú diário
export default function TodayCard() {
  const navigate = useNavigate()
  const { streak, dailyXp, dailyXpGoal, chestOpened, claimChest, streakFreezes } = useGameStore()
  const { open, myRank, weekXp, weekGoal } = useLeague()
  const showPush = useLumiPush((s) => s.show)
  const fx = useFeedback()

  function openChest() {
    if (!claimChest()) return
    fx('reward')
    showPush('Baú de hoje aberto: +50 XP na sua semana.')
  }

  return (
    <section className="today" aria-label="Seu dia">
      <h2>
        <Icon name="flame" /> {streak} {streak === 1 ? 'dia seguido' : 'dias seguidos'}
      </h2>
      {streakFreezes > 0 && <p>O congelamento protege 1 dia sem estudo.</p>}
      <div>
        <div className="week-goal-top">
          <span>{dailyXp >= dailyXpGoal ? 'Meta de hoje batida' : 'Meta de hoje'}</span>
          <span>
            {dailyXp} de {dailyXpGoal} XP
          </span>
        </div>
        <div className="xp-progress-track">
          <div className="xp-progress-fill" style={{ width: `${Math.min(100, (dailyXp / dailyXpGoal) * 100)}%` }} />
        </div>
      </div>
      <WeekGoal weekXp={weekXp} weekGoal={weekGoal} />
      {open && (
        <button type="button" className="report-link" onClick={() => navigate('/ligas')}>
          {LEAGUE_NAME}: você está em {myRank}º lugar
        </button>
      )}
      <button type="button" className="quiet-btn" disabled={chestOpened} onClick={openChest}>
        <Icon name="gift" /> {chestOpened ? 'Baú aberto. Amanhã tem outro.' : 'Abrir o baú do dia: +50 XP'}
      </button>
    </section>
  )
}
