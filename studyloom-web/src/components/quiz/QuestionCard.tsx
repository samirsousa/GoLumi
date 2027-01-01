import { useState } from 'react'
import { useCountdown } from '../../hooks/useCountdown'
import { QUESTION_XP, topicById, type Question } from '../../data/questions'
import ReportError from './ReportError'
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

  let pillText = '⚡ BÔNUS AGILIDADE 2X XP ATIVO!'
  if (!xpAvailable) {
    pillText = '🔁 REVISÃO: XP DE HOJE JÁ GANHO'
  } else if (result?.fast) {
    pillText = `⚡ BÔNUS 2X XP CONQUISTADO EM ${elapsed}s! (+${result.gainedXp} XP)`
  } else if (secondsLeft === 0) {
    pillText = '⏱️ TEMPO ESGOTADO (XP NORMAL)'
  } else if (!bonusActive) {
    pillText = '⏱️ BÔNUS 2X ENCERRADO (XP NORMAL)'
  }

  let lumiSrc = question.type === 'true_false' ? asset('/assets/lumi-coach.webp') : asset('/assets/lumi-hero.webp')
  if (result) {
    lumiSrc = result.correct ? asset('/assets/lumi-celebrate.webp') : asset('/assets/lumi-coach.webp')
  }

  let feedbackTitle = ''
  if (result) {
    const answerText = question.type === 'true_false' ? (question.answer === 'C' ? 'CERTO' : 'ERRADO') : question.answer
    if (!result.correct) feedbackTitle = `🦊 Gabarito: ${answerText}. Esta questão foi para o seu Caderno de Erros.`
    else if (result.fast) feedbackTitle = `🔥 Gabarito: ${answerText}. Você acertou! (⚡ +${result.gainedXp} XP Bônus 2x!)`
    else if (result.gainedXp > 0) feedbackTitle = `🔥 Gabarito: ${answerText}. Você acertou! (+${result.gainedXp} XP)`
    else feedbackTitle = `🔥 Gabarito: ${answerText}. Você acertou!`
  }

  return (
    <article className="story-quiz-card">
      <div className="story-header-meta">
        <span className={`story-pillar-badge ${topic.pillar}`}>
          {topic.icon} Questão {index + 1}/{total} • {topic.subject}
        </span>
        {xpAvailable && (
          <span className="story-xp-pill">
            Base: +{QUESTION_XP} XP | Rápido: +{QUESTION_XP * 2} XP ⚡
          </span>
        )}
      </div>

      <div className="question-timer-box">
        <div className="question-timer-top">
          <span className={`timer-countdown-badge${urgent ? ' urgent' : ''}`}>
            ⏱️ Tempo da Questão: <span>{secondsLeft}s</span>
          </span>
          <span className={`bonus-2x-pill${xpAvailable && (bonusActive || result?.fast) ? '' : ' expired'}`}>
            {pillText}
          </span>
        </div>
        <div className="question-timer-track">
          <div
            className={`question-timer-fill${urgent ? ' urgent' : ''}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="quiz-lumi-presenter">
        <div className="quiz-lumi-avatar">
          <img src={lumiSrc} alt="Lumi na questão" />
        </div>
        <div className="quiz-prompt-bubble">
          <div className="quiz-micro-lesson">Assunto: {question.assunto}</div>
          <h2 className="quiz-question-title">{question.question}</h2>
        </div>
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

      <div
        className={`quiz-feedback-panel${
          result ? ` visible ${result.correct ? 'is-correct' : 'is-wrong'}` : ''
        }`}
      >
        <div className="feedback-header">{feedbackTitle}</div>
        {/* Só entra na tela depois da resposta, para não dar pista nem no leitor de tela */}
        {result && (
          <>
            <p className="feedback-explanation">{question.explanation}</p>
            <div className="quiz-visual-cue">
              <div className="cue-icon-box">📌</div>
              <div>
                Bizu da Lumi: {question.tip}
                {question.source && (
                  <>
                    <br />
                    <strong>Base legal:</strong> {question.source}
                  </>
                )}
              </div>
            </div>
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