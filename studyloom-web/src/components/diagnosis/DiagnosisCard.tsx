import { useNavigate } from 'react-router-dom'
import { careerById } from '../../data/careers'
import { useGameStore } from '../../store/useGameStore'
import { diagnoseSubjects, diagnoseTopics } from '../../utils/diagnosis'

function Row({ label, seen, percent }: { label: string; seen: number; percent: number | null }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      <td className="perf-bar">
        <span className="score-track">
          <span className="score-fill" style={{ width: `${percent ?? 0}%` }} />
        </span>
      </td>
      <td>{percent === null ? '–' : `${percent}%`}</td>
      <td>{seen}</td>
    </tr>
  )
}

function Table({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <table className="perf">
      <caption className="visually-hidden">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{caption}</th>
          <th aria-hidden="true" />
          <th scope="col">Acerto</th>
          <th scope="col">Respostas</th>
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  )
}

// Matérias para todos. O detalhe por assunto e o treino de reforço são do Pro.
export default function DiagnosisCard() {
  const navigate = useNavigate()
  const isPro = useGameStore((s) => s.isPro)
  const stats = useGameStore((s) => s.questionStats)
  const career = careerById(useGameStore((s) => s.careerId))
  const subjects = diagnoseSubjects(career, stats)
  // Da matéria mais fraca para a mais forte. As sem resposta ficam no fim.
  const topics = diagnoseTopics(career, stats).sort((a, b) => (a.percent ?? 101) - (b.percent ?? 101))

  return (
    <section className="panel">
      <h2>Desempenho por matéria</h2>
      <Table caption="Matéria">
        {topics.map(({ topic, seen, percent }) => (
          <Row key={topic.id} label={topic.caption} seen={seen} percent={percent} />
        ))}
      </Table>

      {isPro ? (
        <>
          <h2>Por assunto, do mais fraco ao mais forte</h2>
          {subjects.length === 0 ? (
            <p>Resolva uma bateria para ver os assuntos.</p>
          ) : (
            <Table caption="Assunto">
              {subjects.map((s) => (
                <Row key={`${s.topicId}-${s.assunto}`} label={s.assunto} seen={s.seen} percent={s.percent} />
              ))}
            </Table>
          )}
          {subjects.some((s) => s.percent < 100) && (
            <button type="button" className="primary-3d-btn" onClick={() => navigate('/quiz?modo=reforco')}>
              Treinar meus pontos fracos
            </button>
          )}
        </>
      ) : (
        <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
          Ver por assunto no Pro
        </button>
      )}
    </section>
  )
}
