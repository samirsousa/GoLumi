import type { Question } from '../../data/questions'
import ReportError from './ReportError'

interface Props {
  questions: Question[]
  answers: (string | null)[]
}

// Gabarito comentado, mostrado só depois da entrega
export default function MockReview({ questions, answers }: Props) {
  return (
    <div className="mock-review">
      {questions.map((q, i) => {
        const answer = answers[i]
        const mark = answer === null ? 'Em branco' : answer === q.answer ? 'Certa' : 'Errada'
        return (
          <details key={q.id}>
            <summary>
              <span className={`review-mark ${answer === null ? '' : answer === q.answer ? 'right' : 'wrong'}`}>{mark}</span>{' '}
              {i + 1}. {q.question}
            </summary>
            {q.type === 'multiple_choice' && (
              <ul>
                {q.options.map((o) => (
                  <li key={o.key}>
                    {o.key}) {o.text}
                  </li>
                ))}
              </ul>
            )}
            <p>
              Sua resposta: {answer ?? 'em branco'}. <strong>Gabarito: {q.answer}</strong>
            </p>
            <p>{q.explanation}</p>
            {q.source && <p>Base legal: {q.source}</p>}
            <ReportError questionId={q.id} />
          </details>
        )
      })}
    </div>
  )
}
