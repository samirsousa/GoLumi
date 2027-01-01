import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import WeekGoal from '../components/layout/WeekGoal'
import Icon from '../components/ui/Icon'
import { LEAGUE_NAME, LEAGUES, MIN_LEAGUE_SIZE, NEXT_LEAGUE_NAME, PROMOTION_SLOTS } from '../data/league'
import { rankMedal, useLeague } from '../hooks/useLeague'
import { daysBetween, localDay, weekStartOf } from '../utils/day'

export default function LeaguesPage() {
  const navigate = useNavigate()
  const { entries, myRank, open, xpToPromotion, weekXp, weekGoal, isError } = useLeague()
  const today = localDay()
  const left = 7 - daysBetween(weekStartOf(today), today)

  let headline = `Você está em ${myRank}º, na zona de promoção.`
  if (myRank === 1) headline = 'Você lidera a semana.'
  else if (myRank > PROMOTION_SLOTS) headline = `Você está em ${myRank}º. Faltam ${xpToPromotion} XP para a zona de promoção.`

  return (
    <section className="app-screen active" id="screen-leagues" aria-label="Ligas da semana">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">Sua semana</h1>
          <p className="screen-sub">
            O XP da semana recomeça na segunda-feira, {left === 1 ? 'amanhã' : `em ${left} dias`}.
          </p>
        </div>
      </div>

      <section className="panel week-panel">
        <p className="week-number">
          <strong>{weekXp.toLocaleString('pt-BR')}</strong> XP
        </p>
        <WeekGoal weekXp={weekXp} weekGoal={weekGoal} />
        <p>
          {weekXp >= weekGoal
            ? 'O que vier agora é vantagem para a prova.'
            : `Faltam ${(weekGoal - weekXp).toLocaleString('pt-BR')} XP. Uma etapa sem erros vale de 60 a 120.`}
        </p>
        <button type="button" className="primary-3d-btn" onClick={() => navigate('/quiz')}>
          Resolver questões
        </button>
      </section>

      <section className="panel">
        <h2>Da {LEAGUES[0]} à {LEAGUES.at(-1)}</h2>
        <ol className="ladder">
          {LEAGUES.map((name) => (
            <li key={name} className={name === LEAGUE_NAME ? 'here' : undefined}>
              <span>{name.replace('Liga ', '')}</span>
              {name === LEAGUE_NAME && <small>Você está aqui</small>}
            </li>
          ))}
        </ol>
        <p>
          Os {PROMOTION_SLOTS} primeiros de cada semana sobem. XP vem só de estudo e não pode ser comprado.
        </p>
      </section>

      {open ? (
        <section className="panel">
          <h2>{LEAGUE_NAME}</h2>
          <p>{headline}</p>
          <ol className="ranking">
            {entries.map((entry, i) => (
              <Fragment key={entry.id}>
                <li className={entry.isMe ? 'is-me' : undefined}>
                  <span>{rankMedal(i + 1)}</span>
                  <span className="leader-avatar">{entry.avatar}</span>
                  <span>
                    {entry.name}
                    {entry.isMe && ' (você)'}
                    <small>
                      {entry.streak} {entry.streak === 1 ? 'dia seguido' : 'dias seguidos'}
                      {entry.isPro && ', Pro'}
                    </small>
                  </span>
                  <strong>{entry.weekXp.toLocaleString('pt-BR')} XP</strong>
                </li>
                {i + 1 === PROMOTION_SLOTS && <li className="promo-line">Até aqui, sobe para a {NEXT_LEAGUE_NAME}</li>}
              </Fragment>
            ))}
          </ol>
        </section>
      ) : (
        <section className="panel quiet-panel">
          <Icon name={isError ? 'alert' : 'users'} size={28} />
          <div>
            <h2>{isError ? 'Não foi possível carregar o ranking' : 'O ranking ainda não abriu'}</h2>
            <p>
              {isError
                ? 'Confira a sua conexão e tente de novo mais tarde. Seu XP da semana está salvo.'
                : `Ele abre com ${MIN_LEAGUE_SIZE} concurseiros reais. Até lá, o seu XP da semana já está contando.`}
            </p>
          </div>
        </section>
      )}
    </section>
  )
}
