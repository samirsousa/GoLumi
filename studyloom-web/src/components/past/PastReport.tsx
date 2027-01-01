import { useNavigate } from 'react-router-dom'
import { careerById } from '../../data/careers'
import type { PastExam } from '../../data/pastExams'
import { topicById, type TopicId } from '../../data/questions'
import { useGameStore } from '../../store/useGameStore'
import { clock, gradePast, losses, type PastResult } from '../../utils/pastExam'

function pct(value: number, total: number) {
  return `${Math.max(0, Math.min(100, (value / total) * 100))}%`
}

// Correção da prova oficial: nota, mínimos do edital, perda por matéria e item a item
export default function PastReport({ exam, result }: { exam: PastExam; result: PastResult }) {
  const navigate = useNavigate()
  const isPro = useGameStore((s) => s.isPro)
  const career = careerById(exam.careerId)
  const g = gradePast(exam, result.answers)
  const lost = losses(g.rows)
  const weak = lost.flatMap((r) => (career.topics.includes(r.topicId as TopicId) ? [r.topicId] : [])).slice(0, 3)
  const answered = g.correct + g.wrong
  const name = (id: TopicId | 'outras') => (id === 'outras' ? '📎 Outras matérias' : `${topicById(id).icon} ${topicById(id).subject}`)

  return (
    <div className="exam-report">
      <div className={`exam-verdict ${g.failures.length > 0 ? 'out' : 'in'}`}>
        <strong>
          Nota: {g.score} de {g.total}
        </strong>
        {g.failures.length > 0 ? (
          <>
            <p>Com esta nota, você seria eliminado nesta prova:</p>
            <ul>
              {g.failures.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>
            {g.hasMin
              ? 'Você atingiu as notas mínimas do edital. A classificação dependeu da nota dos outros candidatos.'
              : 'As notas mínimas desta prova não foram conferidas no edital.'}
          </p>
        )}
      </div>
      <p className="diagnosis-detail">
        {g.correct} certas, {g.wrong} erradas e {g.blank} em branco.
        {g.annulled > 0 &&
          (exam.minByHits
            ? ` ${g.annulled} itens anulados saíram da conta.`
            : ` ${g.annulled} ${g.annulled === 1 ? 'item anulado contou' : 'itens anulados contaram'} ponto para todos.`)}
        {result.seconds > 0 && answered > 0 &&
          ` Tempo: ${clock(result.seconds)}, ou ${clock(Math.round(result.seconds / answered)).slice(2)} por item respondido.`}
      </p>
      {g.penalty && g.wrong > 0 && (
        <p className="exam-cost">
          Seus erros tiraram {g.wrong} {g.wrong === 1 ? 'ponto' : 'pontos'}. Com esses itens em branco, a nota seria{' '}
          <strong>{g.score + g.wrong}</strong>.
        </p>
      )}

      {g.blocks.length > 1 && (
        <>
          <h3>📏 Nota por bloco</h3>
          {g.blocks.map((b) => {
            const value = exam.minByHits ? b.hits : b.score
            return (
              <div key={b.label}>
                <div className="diagnosis-row-top">
                  <span>
                    {b.min > 0 && (value >= b.min ? '✅ ' : '❌ ')}
                    {b.label}
                  </span>
                  <span>
                    {value} de {b.valid}
                  </span>
                </div>
                <div className="ach-progress-track exam-track">
                  <div className="ach-progress-fill" style={{ width: pct(value, b.valid) }} />
                  {b.min > 0 && <span className="exam-min" style={{ left: pct(b.min, b.valid) }} />}
                </div>
                {b.min > 0 && (
                  <div className="diagnosis-detail">
                    Mínimo do edital: {b.min}
                    {exam.minByHits && ' acertos'}
                  </div>
                )}
              </div>
            )
          })}
        </>
      )}

      <h3>🎯 Onde ficaram os seus pontos</h3>
      {lost.map((r) => (
        <div key={r.topicId} className="exam-topic">
          <div>
            <strong>{name(r.topicId)}</strong>
            <div className="diagnosis-detail">
              Nota {r.score} de {r.total}. {r.correct} certas, {r.wrong} erradas, {r.blank} em branco.
              {g.penalty && r.wrong > r.correct && ' Aqui os erros custaram mais do que os acertos renderam.'}
            </div>
          </div>
        </div>
      ))}
      {weak.length > 0 && (
        <button
          type="button"
          className={`primary-3d-btn${isPro ? '' : ' gold'}`}
          onClick={() => navigate(isPro ? `/quiz?modo=treino&materia=${weak.join(',')}&n=20` : '/pro')}
        >
          {isPro ? 'Treinar o que mais custou pontos' : '💎 Treinar o que mais custou pontos'}
        </button>
      )}

      <details className="past-items">
        <summary>Ver item por item</summary>
        <div className="past-map">
          {[...exam.key].map((key, i) => {
            const mark = result.answers[i]
            const state = key === 'X' ? 'void' : mark === '-' ? 'blank' : mark === key ? 'right' : 'wrong'
            const label = { void: 'anulado', blank: 'em branco', right: 'certo', wrong: 'errado' }[state]
            return (
              <span key={i} className={state} aria-label={`Item ${i + 1}: ${label}. Gabarito ${key === 'X' ? 'anulado' : key}`}>
                <small>{i + 1}</small>
                {state === 'void' ? 'X' : mark === '-' ? `- ${key}` : mark === key ? mark : `${mark} ${key}`}
              </span>
            )
          })}
        </div>
        <p className="diagnosis-detail">
          Nos errados, a primeira letra é a sua e a segunda é a do gabarito definitivo. X é item anulado.
        </p>
      </details>
      <div className="past-links">
        {exam.keys.map((url, i) => (
          <a key={url} className="card-link" href={url} target="_blank" rel="noopener noreferrer">
            ✅ Gabarito oficial{exam.keys.length > 1 && ` ${i + 1}`}
          </a>
        ))}
      </div>
      <p className="diagnosis-detail">
        Gabarito definitivo publicado pela banca ({exam.board}). A divisão por matéria é do Studyloom.
      </p>
    </div>
  )
}
