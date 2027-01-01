import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCountdown } from '../../hooks/useCountdown'
import { topicById, type Question } from '../../data/questions'

interface Props {
  questions: Question[]
  // Prova em que cada erro anula um acerto
  penalty: boolean
  initialAnswers: (string | null)[]
  // Tempo restante em segundos
  seconds: number
  // Guarda respostas e tempo, para continuar depois
  onSave: (answers: (string | null)[], left: number) => void
  // Uma resposta por questão. Nulo é em branco.
  onFinish: (answers: (string | null)[]) => void
}

function clock(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = String(seconds % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

// Simulado como na prova: um tempo só, sem gabarito no meio, com troca de resposta e questão em branco
export default function MockExam({ questions, penalty, initialAnswers, seconds, onSave, onFinish }: Props) {
  const [answers, setAnswers] = useState<(string | null)[]>(initialAnswers)
  // Ao continuar, abre na primeira em branco
  const [index, setIndex] = useState(() => Math.max(0, initialAnswers.indexOf(null)))
  const [confirming, setConfirming] = useState(false)
  const navigate = useNavigate()
  const left = useCountdown(seconds, true)
  const delivered = useRef(false)
  const question = questions[index]
  const topic = topicById(question.topicId)
  const blank = answers.filter((a) => a === null).length

  // Guarda o andamento a cada resposta, a cada 15 segundos, ao sair da tela e quando o app vai para segundo plano
  const latest = useRef({ answers, left })
  useEffect(() => {
    latest.current = { answers, left }
  }, [answers, left])
  const tick = Math.floor(left / 15)
  useEffect(() => {
    if (!delivered.current) onSave(answers, latest.current.left)
  }, [answers, tick, onSave])
  useEffect(() => {
    const save = () => {
      if (!delivered.current) onSave(latest.current.answers, latest.current.left)
    }
    document.addEventListener('visibilitychange', save)
    return () => {
      document.removeEventListener('visibilitychange', save)
      save()
    }
  }, [onSave])

  // Tempo esgotado entrega a prova como está
  useEffect(() => {
    if (left > 0 || delivered.current) return
    delivered.current = true
    onFinish(answers)
  }, [left, answers, onFinish])

  function choose(key: string) {
    setAnswers((all) => all.map((a, i) => (i === index ? (a === key ? null : key) : a)))
  }

  function go(to: number) {
    setIndex(to)
    setConfirming(false)
  }

  function deliver() {
    if (delivered.current) return
    if (blank > 0 && !confirming) {
      setConfirming(true)
      return
    }
    delivered.current = true
    onFinish(answers)
  }

  return (
    <article className="story-quiz-card">
      <div className="story-header-meta">
        <span className={`story-pillar-badge ${topic.pillar}`}>
          {topic.icon} Questão {index + 1}/{questions.length} • {topic.subject}
        </span>
        <span className="story-xp-pill" role="timer">
          ⏱️ {clock(left)}
        </span>
      </div>
      <p className="mock-rule">
        {penalty
          ? 'Cada erro anula um acerto. Na dúvida, você pode deixar em branco.'
          : 'Erro não desconta ponto. Responda todas.'}{' '}
        O gabarito aparece no fim.
      </p>
      <h2 className="quiz-question-title">{question.question}</h2>

      <div className={`quiz-options-list${question.type === 'true_false' ? ' tf-grid' : ''}`}>
        {question.options.map((opt) => {
          const chosen = answers[index] === opt.key
          return (
            <button
              key={opt.key}
              type="button"
              className={`quiz-option-btn${chosen ? ' chosen' : ''}`}
              aria-pressed={chosen}
              onClick={() => choose(opt.key)}
            >
              <span className="option-key">{opt.key}</span>
              <span>{opt.text}</span>
            </button>
          )
        })}
      </div>

      {index < questions.length - 1 && (
        <button type="button" className="primary-3d-btn" onClick={() => go(index + 1)}>
          Próxima questão ➔
        </button>
      )}
      <button type="button" className="primary-3d-btn emerald" id="btn-deliver-mock" onClick={deliver}>
        {confirming ? `Entregar com ${blank} em branco?` : 'Entregar simulado'}
      </button>
      <button type="button" className="report-link" onClick={() => navigate('/prova')}>
        ⏸️ Pausar e continuar depois
      </button>

      <div className="mock-map" aria-label="Questões do simulado">
        {questions.map((q, i) => (
          <button
            key={q.id}
            type="button"
            className={`${answers[i] ? 'answered' : ''}${i === index ? ' current' : ''}`}
            aria-label={`Questão ${i + 1}, ${answers[i] ? 'respondida' : 'em branco'}`}
            aria-current={i === index}
            onClick={() => go(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </article>
  )
}
