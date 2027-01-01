import { useState } from 'react'
import { careerById, careers, type CareerId } from '../../data/careers'
import { demoHits, demoScore } from '../../utils/demo'
import { hasPenalty } from '../../utils/exam'
import ScoreBar from '../ui/ScoreBar'

interface Props {
  careerId: CareerId
  onCareer: (id: CareerId) => void
}

// Calculadora da nota de corte: o visitante muda os acertos e vê se seria eliminado
export default function CutoffDemo({ careerId, onCareer }: Props) {
  const career = careerById(careerId)
  const exam = career.fullExam!
  const [hits, setHits] = useState(() => demoHits(career))
  const result = demoScore(career, hits)
  const out = result.reasons.length > 0

  function change(id: CareerId) {
    onCareer(id)
    setHits(demoHits(careerById(id)))
  }

  return (
    <section className="demo" aria-label="Simule a sua nota">
      <label className="demo-pick">
        Simule no seu concurso
        <select value={careerId} onChange={(e) => change(e.target.value as CareerId)}>
          {careers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </label>

      {result.blocks.map((b, i) => (
        <div key={b.label} className="demo-block">
          <ScoreBar
            label={b.label}
            value={b.value}
            total={b.total}
            min={b.min}
            text={exam.minByHits ? `${b.value} acertos de ${b.items}` : `nota ${b.value} de ${b.total}`}
            detail={b.min ? undefined : 'O edital não fixa mínimo neste bloco'}
          />
          <label>
            <span>
              {b.hits} acertos em {b.items}
            </span>
            <input
              type="range"
              min={0}
              max={b.items}
              value={b.hits}
              aria-label={`Acertos em ${b.label}`}
              onChange={(e) => setHits(hits.map((h, j) => (j === i ? Number(e.target.value) : h)))}
            />
          </label>
        </div>
      ))}

      <div className={`demo-verdict${out ? ' out' : ''}`} role="status">
        <strong>{out ? 'Eliminado' : 'Acima das notas mínimas'}</strong>
        <p>
          {result.hits} acertos em {result.items}, nota {result.score} de {result.total}.{' '}
          {out
            ? `Abaixo do mínimo: ${new Intl.ListFormat('pt-BR').format(result.reasons)}.`
            : 'A classificação ainda depende dos outros candidatos.'}
        </p>
      </div>
      <p className="demo-note">
        Regras do {exam.source}.{' '}
        {hasPenalty(career) ? 'Aqui, o que não é acerto conta como erro, e cada erro anula um acerto.' : 'Erro não desconta ponto.'}
        {exam.noZero && ' Este edital também elimina quem zera uma disciplina.'}
      </p>
    </section>
  )
}
