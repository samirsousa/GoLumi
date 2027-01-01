import { useState } from 'react'
import { useCountdown } from '../../hooks/useCountdown'
import { QUESTION_XP, topicById, type Question } from '../../data/questions'
import ReportError from './ReportError'
import Icon from '../ui/Icon'
import { asset } from '../../utils/asset'

export interface AnswerResult {
  correct: boolean
  gainedXp: number
  // Acerto com o bônus 2x aplicado
  fast: boolean
}

interface Props {
  question: Question
  index: number
  total: number
  nextLabel: string
  // Falso quando a questão já deu XP hoje
  xpAvailable: boolean
  // Registra a resposta e devolve o XP ganho
  onAnswer: (correct: boolean, xp: number) => number
  onNext: () => void
}

const URGENT_AT_SECONDS = 8
// O bônus 2x vale enquanto restar mais da metade do tempo
const BONUS_RATIO = 0.5

export default function QuestionCard({
  question,
  index,
  total,
  nextLabel,
  xpAvailable: xpAvailableNow,
  onAnswer,
  onNext,
}: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [result, setResult] = useState<AnswerResult | null>(null)

  // Fixa o valor inicial: responder muda o store e não pode mudar o texto desta questão
  const [xpAvailable] = useState(xpAvailableNow)
  const topic = topicById(question.topicId)

  const secondsLeft = useCountdown(question.timeLimit, selected === null)
  const bonusActive = secondsLeft > question.timeLimit * BONUS_RATIO
  const urgent = secondsLeft > 0 && secondsLeft <= URGENT_AT_SECONDS
  const pct = Math.round((secondsLeft / question.timeLimit) * 100)
  const elapsed = question.timeLimit - secondsLeft

  function handleSelect(i: number) {
    if (selected !== null) return
    const correct = question.options[i].key === question.answer
    const gainedXp = onAnswer(correct, bonusActive ? QUESTION_XP * 2 : QUESTION_XP)
    setSelected(i)
    setResult({ correct, gainedXp, fast: gainedXp > QUESTION_XP })
  }

  let xpText = `Vale ${QUESTION_XP * 2} XP na primeira metade do tempo`
  if (!xpAvailable) xpText = 'Esta questão já deu XP hoje'
  else if (result?.fast) xpText = `Respondida em ${elapsed} s: XP em dobro`
  else if (!bonusActive) xpText = `Vale ${QUESTION_XP} XP`

  let feedbackTitle = ''
  if (result) {
    const answerText = question.type === 'true_false' ? (question.answer === 'C' ? 'certo' : 'errado') : question.answer
    const xp = result.gainedXp > 0 ? ` +${result.gainedXp} XP` : ''
    feedbackTitle = result.correct
      ? `Você acertou. Gabarito: ${answerText}.${xp}`
      : `Gabarito: ${answerText}. A questão foi para o Caderno de erros.`
  }

  return (
    <article className="story-quiz-card">
      <div className="quiz-meta">
        <span>
          Questão {index + 1} de {total}, {topic.subject}
        </span>
        <span className={`timer-countdown-badge${urgent ? ' urgent' : ''}`} role="timer">
          <Icon name="clock" size={18} /> {secondsLeft} s
        </span>
      </div>
      <div className="question-timer-track">
        <div className={`question-timer-fill${urgent ? ' urgent' : ''}`} style={{ width: `${pct}%` }} />
      </div>

      <div>
        <p className="quiz-micro-lesson">{question.assunto}</p>
        <h2 className="quiz-question-title">{question.question}</h2>
      </div>

      <div className={`quiz-options-list${question.type === 'true_false' ? ' tf-grid' : ''}`}>
        {question.options.map((opt, i) => {
          const answered = selected !== null
          const classes = ['quiz-option-btn']
          if (answered && opt.key === question.answer) classes.push('correct')
          if (answered && i === selected && opt.key !== question.answer) classes.push('wrong')
          return (
            <button
              key={opt.key}
              type="button"
              className={classes.join(' ')}
              disabled={answered}
              onClick={() => handleSelect(i)}
            >
              <span className="option-key">{opt.key}</span>
              <span>{opt.text}</span>
            </button>
          )
        })}
      </div>

      {!result && <p className="quiz-xp">{xpText}</p>}
      <div
        className={`quiz-feedback-panel${
          result ? ` visible ${result.correct ? 'is-correct' : 'is-wrong'}` : ''
        }`}
      >
        <div className="feedback-top">
          {result && (
            <img src={asset(result.correct ? '/assets/lumi-celebrate.webp' : '/assets/lumi-coach.webp')} alt="" />
          )}
          <p className="feedback-header">{feedbackTitle}</p>
        </div>
        {/* Só entra na tela depois da resposta, para não dar pista nem no leitor de tela */}
        {result && (
          <>
            <p className="feedback-explanation">{question.explanation}</p>
            <p className="feedback-explanation">
              <strong>Para lembrar:</strong> {question.tip}
            </p>
            {question.source && (
              <p className="feedback-explanation">
                <strong>Base legal:</strong> {question.source}
              </p>
            )}
          </>
        )}
        {result && <ReportError questionId={question.id} />}
        <button type="button" className="primary-3d-btn" onClick={onNext}>
          {nextLabel}
        </button>
      </div>
    </article>
  )
}