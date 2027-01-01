import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import WeekGoal from '../components/layout/WeekGoal'
import { LEAGUE_NAME, MIN_LEAGUE_SIZE, NEXT_LEAGUE_NAME, PROMOTION_SLOTS } from '../data/league'
import { rankMedal, useLeague } from '../hooks/useLeague'

export default function LeaguesPage() {
  const navigate = useNavigate()
  const { entries, myRank, open, xpToPromotion, weekXp, weekGoal, isError } = useLeague()

  let headline = `Você está em #${myRank}, na zona de promoção!`
  if (myRank === 1) headline = 'Você lidera a semana!'
  else if (myRank > PROMOTION_SLOTS) headline = `Você está em #${myRank}. Faltam ${xpToPromotion} XP para a zona de promoção.`

  return (
    <section className="app-screen active" id="screen-leagues" aria-label="Ligas semanais de concurseiros">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">🏆 {open ? LEAGUE_NAME : 'Sua Semana'}</h1>
          <p className="screen-sub">
            {open
              ? `Os ${PROMOTION_SLOTS} primeiros da semana sobem para a ${NEXT_LEAGUE_NAME}.`
              : 'Seu XP recomeça toda segunda-feira. Bata a sua própria meta!'}
          </p>
        </div>
      </div>

      <div className="side-widget-card">
        <WeekGoal weekXp={weekXp} weekGoal={weekGoal} />
        <button type="button" className="primary-3d-btn" onClick={() => navigate('/quiz')}>
          Resolver questões
        </button>
      </div>

      {open ? (
        <>
          <p className="league-headline">{headline}</p>
          <div className="leaderboard-list">
            {entries.map((entry, i) => {
              const rank = i + 1
              return (
                <Fragment key={entry.id}>
                  <div className={`leader-row${entry.isMe ? ' is-me' : ''}`}>
                    <div className="leader-rank">{rankMedal(rank)}</div>
                    <div className="leader-avatar">{entry.avatar}</div>
                    <div className="leader-info">
                      <div className="leader-name">
                        {entry.name}
                        {entry.isMe && ' (Você)'}{' '}
                        {entry.isPro && (
                          <span style={{ color: 'var(--gold-500)', fontSize: '0.72rem' }}>💎 PRO</span>
                        )}
                      </div>
                      <div className="leader-streak">🔥 {entry.streak} dias de ofensiva</div>
                    </div>
                    <div className="leader-xp">{entry.weekXp.toLocaleString('pt-BR')} XP</div>
                  </div>
                  {rank === PROMOTION_SLOTS && (
                    <div className="promo-zone-divider">
                      ▲ ZONA DE PROMOÇÃO PARA {NEXT_LEAGUE_NAME.toUpperCase()} ▲
                    </div>
                  )}
                </Fragment>
              )
            })}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <strong>{isError ? 'Não foi possível carregar o ranking' : 'As ligas ainda não abriram'}</strong>
          <p>
            {isError
              ? 'Confira a sua conexão e tente de novo mais tarde. Seu XP da semana está salvo.'
              : `O ranking semanal abre quando houver pelo menos ${MIN_LEAGUE_SIZE} concurseiros reais participando.`}
          </p>
        </div>
      )}
    </section>
  )
}
