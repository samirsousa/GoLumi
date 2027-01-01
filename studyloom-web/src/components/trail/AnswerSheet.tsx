import { useNavigate } from 'react-router-dom'
import { topicById, type TopicId } from '../../data/questions'
import type { TopicProgress } from '../../utils/progress'
import Icon from '../ui/Icon'
import Bubbles from './Bubbles'

interface Props {
  progress: TopicProgress[]
  current: TopicId | null
}

function label(p: TopicProgress) {
  const { subject } = topicById(p.topicId)
  if (p.complete) return `${subject}, concluída com ${p.percent}% de acerto`
  if (p.stagesDone < p.stages) return `${subject}, etapa ${p.stagesDone + 1} de ${p.stages}`
  return `${subject}, refazer os erros, ${p.percent}% de acerto`
}

// A trilha como um cartão-resposta: uma linha por matéria, uma bolinha por etapa
export default function AnswerSheet({ progress, current }: Props) {
  const navigate = useNavigate()
  const total = progress.reduce((n, p) => n + p.total, 0)
  const seen = progress.reduce((n, p) => n + p.seen, 0)

  return (
    <section className="sheet" aria-labelledby="sheet-title">
      <header className="sheet-head">
        <div>
          <h2 id="sheet-title">Cartão-resposta da sua trilha</h2>
          <p>Cada bolinha é uma etapa de 6 questões. Escolha a matéria e preencha a próxima.</p>
        </div>
        <p className="sheet-count">
          <strong>{seen.toLocaleString('pt-BR')}</strong> de {total.toLocaleString('pt-BR')} questões
        </p>
      </header>
      <ol>
        {progress.map((p) => {
          const { caption } = topicById(p.topicId)
          return (
            <li key={p.topicId} className={p.topicId === current ? 'current' : undefined}>
              <button type="button" aria-label={label(p)} onClick={() => navigate(`/quiz?materia=${p.topicId}`)}>
                <span className="sheet-name">
                  {caption}
                  <small>
                    {p.seen === 0
                      ? `${p.total} questões`
                      : p.seen === p.total && !p.complete
                        ? `${p.percent}% de acerto. Refaça os erros.`
                        : `${p.percent}% de acerto`}
                  </small>
                </span>
                <Bubbles stages={p.stages} done={p.stagesDone} />
                {p.complete ? <Icon name="check" className="sheet-done" /> : <Icon name="chevron" />}
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
