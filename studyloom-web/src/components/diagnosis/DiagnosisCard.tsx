import { useNavigate } from 'react-router-dom'
import { careerById } from '../../data/careers'
import { topicById } from '../../data/questions'
import { useGameStore } from '../../store/useGameStore'
import { diagnoseSubjects, diagnoseTopics } from '../../utils/diagnosis'

function Row({ label, detail, percent }: { label: string; detail: string; percent: number | null }) {
  return (
    <div>
      <div className="diagnosis-row-top">
        <span>{label}</span>
        <span>{percent === null ? '—' : `${percent}%`}</span>
      </div>
      <div className="ach-progress-track">
        <div className="ach-progress-fill" style={{ width: `${percent ?? 0}%` }} />
      </div>
      <div className="diagnosis-detail">{detail}</div>
    </div>
  )
}

function answers(count: number) {
  return count === 1 ? '1 resposta' : `${count} respostas`
}

// Matérias para todos. O detalhe por assunto e o treino de reforço são do Pro.
export default function DiagnosisCard() {
  const navigate = useNavigate()
  const isPro = useGameStore((s) => s.isPro)
  const stats = useGameStore((s) => s.questionStats)
  const career = careerById(useGameStore((s) => s.careerId))
  const subjects = diagnoseSubjects(career, stats)
  const hasWeak = subjects.some((s) => s.percent < 100)

  return (
    <>
      <div className="section-block-title">
        <span>📊 Diagnóstico de Desempenho</span>
      </div>
      <div className="diagnosis-card">
        {diagnoseTopics(career, stats).map(({ topic, seen, percent }) => (
          <Row
            key={topic.id}
            label={`${topic.icon} ${topic.subject}`}
            detail={seen > 0 ? answers(seen) : 'Ainda sem respostas'}
            percent={percent}
          />
        ))}
      </div>

      {isPro ? (
        <>
          <div className="section-block-title">
            <span>🎯 Por Assunto, do Mais Fraco ao Mais Forte</span>
          </div>
          <div className="diagnosis-card">
            {subjects.length === 0 && (
              <p className="diagnosis-detail">Resolva uma bateria para ver o diagnóstico por assunto.</p>
            )}
            {subjects.map((s) => (
              <Row
                key={`${s.topicId}-${s.assunto}`}
                label={`${topicById(s.topicId).icon} ${s.assunto}`}
                detail={answers(s.seen)}
                percent={s.percent}
              />
            ))}
            {hasWeak && (
              <button type="button" className="primary-3d-btn" onClick={() => navigate('/quiz?modo=reforco')}>
                Treinar meus pontos fracos
              </button>
            )}
          </div>
        </>
      ) : (
        <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
          💎 Ver por assunto e treinar pontos fracos
        </button>
      )}
    </>
  )
}
