import { useEffect, useRef, useState } from 'react'
import type { PastExam } from '../../data/pastExams'
import { topicById } from '../../data/questions'
import { clock, isTrueFalse, topicOf, type PastDraft } from '../../utils/pastExam'

interface Props {
  exam: PastExam
  draft: PastDraft
  onSave: (draft: PastDraft) => void
  onDeliver: (draft: PastDraft) => void
  onExit: () => void
}

// Cartão-resposta da prova oficial. O caderno abre na página da banca, em outra aba.
export default function PastSheet({ exam, draft, onSave, onDeliver, onExit }: Props) {
  const [answers, setAnswers] = useState(draft.answers)
  const [seconds, setSeconds] = useState(draft.seconds)
  const [running, setRunning] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const keys = isTrueFalse(exam) ? 'CE' : 'ABCDE'
  const blank = answers.split('-').length - 1

  // O tempo vem da hora do aparelho, e não da contagem: o navegador para o relógio da aba que está atrás do caderno
  const started = useRef({ at: 0, from: draft.seconds })
  useEffect(() => {
    if (!running) return
    const update = () => setSeconds(started.current.from + Math.round((Date.now() - started.current.at) / 1000))
    const timer = setInterval(update, 1000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [running])

  const latest = useRef({ answers, seconds })
  useEffect(() => {
    latest.current = { answers, seconds }
  }, [answers, seconds])
  const delivered = useRef(false)
  const tick = Math.floor(seconds / 15)
  useEffect(() => {
    if (!delivered.current) onSave(latest.current)
  }, [answers, tick, onSave])
  useEffect(
    () => () => {
      if (!delivered.current) onSave(latest.current)
    },
    [onSave],
  )

  function toggleClock() {
    started.current = { at: Date.now(), from: seconds }
    setRunning(!running)
  }

  function mark(index: number, key: string) {
    setConfirming(false)
    setAnswers((all) => all.slice(0, index) + (all[index] === key ? '-' : key) + all.slice(index + 1))
  }

  function deliver() {
    if (blank > 0 && !confirming) {
      setConfirming(true)
      return
    }
    delivered.current = true
    onDeliver({ answers, seconds })
  }

  return (
    <>
      <div className="diagnosis-card">
        <p className="exam-text">
          1. Abra o caderno no site da banca. 2. Inicie o tempo. 3. Marque aqui as suas respostas.
          {isTrueFalse(exam) && ' Cada erro anula um acerto, então deixe em branco o que não souber.'}
        </p>
        {exam.commented && (
          <p className="exam-text">
            ⚠️ A banca só publica este caderno com o gabarito comentado. Cubra a justificativa de cada item e leia só
            depois de marcar.
          </p>
        )}
        <div className="past-links">
          {exam.booklets.map((url, i) => (
            <a key={url} className="card-link" href={url} target="_blank" rel="noopener noreferrer">
              📄 Caderno{exam.booklets.length > 1 && ` ${i + 1}`}
            </a>
          ))}
        </div>
        <div className="past-clock">
          <span role="timer">⏱️ {clock(seconds)}</span>
          <button type="button" className="card-link" onClick={toggleClock}>
            {running ? '⏸️ Pausar' : seconds > 0 ? '▶️ Continuar' : '▶️ Iniciar tempo'}
          </button>
        </div>
      </div>

      <div className="past-sheet">
        {[...answers].map((answer, i) => {
          const topicId = topicOf(exam, i + 1)
          const first = i === 0 || topicOf(exam, i) !== topicId
          return (
            <div key={i} className="past-item">
              {first && (
                <h2>{topicId === 'outras' ? '📎 Outras matérias' : `${topicById(topicId).icon} ${topicById(topicId).subject}`}</h2>
              )}
              <div className="past-row" role="group" aria-label={`Item ${i + 1}`}>
                <span>{i + 1}</span>
                {[...keys].map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={answer === key ? 'chosen' : ''}
                    aria-pressed={answer === key}
                    aria-label={`Item ${i + 1}, ${key}`}
                    onClick={() => mark(i, key)}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="past-footer">
        <button type="button" className="primary-3d-btn emerald" id="btn-deliver-past" onClick={deliver}>
          {confirming ? `Corrigir com ${blank} em branco?` : `Corrigir (${answers.length - blank} de ${answers.length})`}
        </button>
        <button type="button" className="report-link" onClick={onExit}>
          ⏸️ Guardar e continuar depois
        </button>
      </div>
    </>
  )
}
