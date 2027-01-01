import { useState } from 'react'

// Uma questão do banco (tra-005), escrita aqui porque a página abre antes de o banco carregar
const question = {
  topic: 'Legislação de Trânsito',
  text: 'As vias internas de condomínios formados por unidades autônomas não são consideradas vias terrestres para os efeitos do Código de Trânsito.',
  answer: 'E',
  explanation:
    'O Código inclui expressamente essas vias, assim como as praias abertas à circulação e os estacionamentos privados de uso coletivo.',
  source: 'CTB, art. 2º, parágrafo único',
}

export default function TryQuestion() {
  const [chosen, setChosen] = useState<string | null>(null)
  const right = chosen === question.answer

  return (
    <div className="story-quiz-card">
      <p className="quiz-micro-lesson">{question.topic}. Julgue o item:</p>
      <p className="quiz-question-title">{question.text}</p>
      <div className="quiz-options-list tf-grid">
        {[
          ['C', 'Certo'],
          ['E', 'Errado'],
        ].map(([key, text]) => {
          const state = chosen === null ? '' : key === question.answer ? ' correct' : key === chosen ? ' wrong' : ''
          return (
            <button
              key={key}
              type="button"
              className={`quiz-option-btn${state}`}
              disabled={chosen !== null}
              onClick={() => setChosen(key)}
            >
              <span className="option-key">{key}</span>
              <span>{text}</span>
            </button>
          )
        })}
      </div>
      <div role="status">
        {chosen && (
          <div className={`quiz-feedback-panel visible ${right ? 'is-correct' : 'is-wrong'}`}>
            <p className="feedback-header">{right ? 'Você acertou. Gabarito: errado.' : 'Não foi desta vez. Gabarito: errado.'}</p>
            <p className="feedback-explanation">{question.explanation}</p>
            <p className="feedback-explanation">
              <strong>Base legal:</strong> {question.source}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
