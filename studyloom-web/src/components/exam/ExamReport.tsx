import { useNavigate } from 'react-router-dom'
import { careerById } from '../../data/careers'
import { topicById } from '../../data/questions'
import { useGameStore } from '../../store/useGameStore'
import { failures, hasPenalty, hitsOf, scoreOf, weightOf, type MockResult } from '../../utils/exam'

function pct(value: number, total: number) {
  return `${Math.max(0, Math.min(100, (value / total) * 100))}%`
}

// Leitura do simulado: eliminação por bloco, custo dos erros e onde há mais pontos a ganhar
export default function ExamReport({ result }: { result: MockResult }) {
  const navigate = useNavigate()
  const isPro = useGameStore((s) => s.isPro)
  const career = careerById(result.careerId)
  const penalty = hasPenalty(career)
  const byHits = career.fullExam?.minByHits
  const reasons = failures(career, result)
  const topics = result.topics
    .map((t) => {
      const weight = weightOf(career, t.topicId, result.full)
      return { ...t, score: scoreOf(t.correct, t.wrong, penalty) * weight, max: t.total * weight }
    })
    .sort((a, b) => b.max - b.score - (a.max - a.score))

  return (
    <div className="exam-report">
      {career.fullExam && result.full && (
        <>
          <div className={`exam-verdict ${reasons.length > 0 ? 'out' : 'in'}`}>
            <strong>
              {reasons.length > 0
                ? `Com esta nota, você seria eliminado pelo ${career.fullExam.source}.`
                : `Você atingiu todas as notas mínimas do ${career.fullExam.source}.`}
            </strong>
            {reasons.length > 0 ? (
              <ul>
                {reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ) : (
              <p>A nota mínima evita a eliminação. A classificação depende da nota dos outros candidatos.</p>
            )}
          </div>

          <h3>📏 Nota por bloco</h3>
          {result.blocks
            .map((b) => ({ ...b, value: byHits ? hitsOf(career, result, b.label) : b.score }))
            .map((b) => (
            <div key={b.label}>
              <div className="diagnosis-row-top">
                <span>
                  {b.min > 0 && (b.value >= b.min ? '✅ ' : '❌ ')}
                  {b.label}
                </span>
                <span>
                  {b.score} de {b.total}
                </span>
              </div>
              <div className="ach-progress-track exam-track">
                <div className="ach-progress-fill" style={{ width: pct(b.value, b.total) }} />
                {b.min > 0 && <span className="exam-min" style={{ left: pct(b.min, b.total) }} />}
              </div>
              {b.min > 0 && (
                <div className="diagnosis-detail">
                  {byHits ? `Mínimo do edital: ${b.min} acertos. Você fez ${b.value}.` : `Mínimo do edital: ${b.min}`}
                </div>
              )}
            </div>
          ))}
          <div className="diagnosis-detail">
            Conjunto da prova: nota {result.score} de {result.total}
            {!byHits && `, com mínimo de ${career.fullExam.minTotal}`}
          </div>
        </>
      )}

      {penalty && result.wrong > 0 && (
        <p className="exam-cost">
          Seus {result.wrong} {result.wrong === 1 ? 'erro tirou' : 'erros tiraram'} {result.wrong}{' '}
          {result.wrong === 1 ? 'ponto' : 'pontos'}. Se você tivesse deixado esses itens em branco, a nota seria{' '}
          <strong>{result.correct}</strong>, e não {result.score}.
        </p>
      )}

      <h3>🎯 Onde há mais pontos a ganhar</h3>
      {topics
        .filter((t) => t.score < t.max)
        .map((t, i) => (
          <div key={t.topicId} className="exam-topic">
            <div>
              <strong>
                {topicById(t.topicId).icon} {topicById(t.topicId).subject}
              </strong>
              <div className="diagnosis-detail">
                {t.correct} certas, {t.wrong} erradas, {t.total - t.correct - t.wrong} em branco. Nota {t.score} de{' '}
                {t.max}.
                {penalty && t.wrong > t.correct && ' Aqui você perdeu mais pontos do que ganhou.'}
              </div>
            </div>
            {i < 3 && (
              <button
                type="button"
                onClick={() =>
                  navigate(isPro ? `/quiz?modo=treino&materia=${t.topicId}&n=10` : `/quiz?materia=${t.topicId}`)
                }
              >
                Treinar
              </button>
            )}
          </div>
        ))}
    </div>
  )
}
