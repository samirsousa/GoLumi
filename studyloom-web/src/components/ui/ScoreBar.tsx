import Icon from './Icon'

interface Props {
  label: string
  value: number
  total: number
  // Nota mínima do edital, marcada na barra. Sem ela, o edital não exige mínimo aqui.
  min?: number
  // Texto do lado direito, quando não for "valor de total"
  text?: string
  detail?: string
}

function pct(value: number, total: number) {
  return `${Math.max(0, Math.min(100, (value / total) * 100))}%`
}

// Nota de um bloco, com a linha de corte do edital
export default function ScoreBar({ label, value, total, min = 0, text, detail }: Props) {
  const out = min > 0 && value < min
  return (
    <div className={`score${out ? ' out' : ''}`}>
      <div className="score-top">
        <span>
          {min > 0 && <Icon name={out ? 'x' : 'check'} size={16} />} {label}
        </span>
        <span>{text ?? `${value} de ${total}`}</span>
      </div>
      <div className="score-track">
        <div className="score-fill" style={{ width: pct(value, total) }} />
        {min > 0 && <span className="score-min" style={{ left: pct(min, total) }} />}
      </div>
      {(detail || min > 0) && <div className="score-detail">{detail ?? `Mínimo do edital: ${min}`}</div>}
    </div>
  )
}
