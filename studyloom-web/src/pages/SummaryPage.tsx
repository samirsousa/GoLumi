import { useNavigate } from 'react-router-dom'
import { careerById, careerQuestions } from '../data/careers'
import { topicById, type Question } from '../data/questions'
import { useGameStore } from '../store/useGameStore'

// Macetes e base legal por matéria e assunto. No grátis, só do que já foi respondido.
export default function SummaryPage() {
  const navigate = useNavigate()
  const isPro = useGameStore((s) => s.isPro)
  const stats = useGameStore((s) => s.questionStats)
  const career = careerById(useGameStore((s) => s.careerId))
  const all = careerQuestions(career)
  const visible = isPro ? all : all.filter((q) => stats[q.id])
  const missed = visible.filter((q) => stats[q.id] && stats[q.id].correct < stats[q.id].seen).length

  // Abre todas as matérias antes de imprimir, porque o que está recolhido não sai no papel
  function printAll() {
    document.querySelectorAll<HTMLDetailsElement>('.summary-topic').forEach((d) => {
      d.open = true
    })
    window.print()
  }

  return (
    <section className="app-screen active" id="screen-summary" aria-label="Resumo de véspera">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">📖 Resumo de Véspera</h1>
          <p className="screen-sub">
            {career.label} • {visible.length} de {all.length} pontos
            {missed > 0 && ` • ⚠️ marca os ${missed} que você já errou`}
          </p>
        </div>
      </div>

      {!isPro && (
        <div className="diagnosis-card no-print">
          <p className="exam-text">
            Aqui aparecem os pontos das questões que você já respondeu. No Pro, o resumo traz a trilha inteira.
          </p>
          <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
            💎 Ver o resumo completo
          </button>
        </div>
      )}
      {visible.length > 0 && (
        <button type="button" className="report-link no-print" onClick={printAll}>
          🖨️ Imprimir ou salvar em PDF
        </button>
      )}

      {career.topics.map((topicId) => {
        const groups = new Map<string, Question[]>()
        for (const q of visible) {
          if (q.topicId === topicId) groups.set(q.assunto, [...(groups.get(q.assunto) ?? []), q])
        }
        if (groups.size === 0) return null
        const topic = topicById(topicId)
        return (
          <details key={topicId} className="summary-topic">
            <summary>
              {topic.icon} {topic.subject}
            </summary>
            {[...groups].map(([assunto, list]) => (
              <div key={assunto}>
                <h3>{assunto}</h3>
                <ul>
                  {list.map((q) => (
                    <li key={q.id}>
                      {stats[q.id] && stats[q.id].correct < stats[q.id].seen && '⚠️ '}
                      <strong>{q.tip}</strong> {q.explanation}
                      {q.source && <span className="summary-source"> {q.source}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
        )
      })}
    </section>
  )
}
