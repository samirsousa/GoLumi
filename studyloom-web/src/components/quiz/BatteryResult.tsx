import { asset } from '../../utils/asset'
import Icon, { type IconName } from '../ui/Icon'
import Bubbles from '../trail/Bubbles'
import ScoreBar from '../ui/ScoreBar'

export interface ResultAction {
  icon: IconName
  label: string
  go: () => void
}

interface Props {
  kind: string
  title: string
  summary: string
  happy: boolean
  // Acerto de cada questão, na ordem. Nos simulados o gabarito vem depois, então fica vazio.
  marks: boolean[]
  // Matéria da bateria, com a etapa feita agora
  topic?: { name: string; stages: number; done: number; fresh?: number; complete: boolean }
  // Nota do simulado, com a linha do mínimo quando o edital tem
  score?: { value: number; total: number; min?: number; detail: string }
  stats: { label: string; value: string }[]
  primary: { label: string; go: () => void }
  others: ResultAction[]
  children?: React.ReactNode
}

// Resultado de qualquer bateria: o que aconteceu, o que mudou e uma próxima ação
export default function BatteryResult({ kind, title, summary, happy, marks, topic, score, stats, primary, others, children }: Props) {
  return (
    <article className={`result${topic?.complete ? ' finished' : ''}`}>
      <header className="result-head">
        <img src={asset(happy ? '/assets/lumi-celebrate.webp' : '/assets/lumi-coach.webp')} alt="" />
        <div>
          <p>{kind}</p>
          <h1>{title}</h1>
        </div>
      </header>

      {marks.length > 0 && (
        <ol className="result-marks" aria-label="Suas respostas">
          {marks.map((right, i) => (
            <li key={i} className={right ? 'right' : 'wrong'} aria-label={`Questão ${i + 1}: ${right ? 'certa' : 'errada'}`}>
              <Icon name={right ? 'check' : 'x'} size={18} />
            </li>
          ))}
        </ol>
      )}

      {score && (
        <ScoreBar label="Sua nota" value={score.value} total={score.total} min={score.min} detail={score.detail} />
      )}

      {topic && (
        <div className="result-sheet">
          <p>
            <strong>{topic.name}</strong>
            <span>
              {topic.done} de {topic.stages} etapas
            </span>
          </p>
          <Bubbles stages={topic.stages} done={topic.done} fresh={topic.fresh} all={topic.complete} />
        </div>
      )}

      <p className="result-summary">{summary}</p>

      <dl className="stat-strip">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <button type="button" className="primary-3d-btn" onClick={primary.go}>
        {primary.label}
      </button>
      {others.length > 0 && (
        <ul className="link-list">
          {others.map((o) => (
            <li key={o.label}>
              <button type="button" onClick={o.go}>
                <Icon name={o.icon} />
                <span>{o.label}</span>
                <Icon name="chevron" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {children}
    </article>
  )
}
