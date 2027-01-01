interface Props {
  weekXp: number
  weekGoal: number
}

// Meta da semana do próprio aluno. Não depende de outros participantes.
export default function WeekGoal({ weekXp, weekGoal }: Props) {
  const pct = Math.min(100, Math.round((weekXp / weekGoal) * 100))
  return (
    <div>
      <div className="week-goal-top">
        <span>{weekXp >= weekGoal ? '✅ Meta da semana batida' : 'Meta da semana'}</span>
        <span>
          {weekXp.toLocaleString('pt-BR')} / {weekGoal.toLocaleString('pt-BR')} XP
        </span>
      </div>
      <div className="xp-progress-track">
        <div className="xp-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
