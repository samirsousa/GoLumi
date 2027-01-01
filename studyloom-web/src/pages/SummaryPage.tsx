import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import { careerById, careerQuestions } from '../data/careers'
import { topicById, type Question } from '../data/questions'
import { useGameStore } from '../store/useGameStore'

// Macetes e base legal por matéria e assunto. No grátis, só do que já foi respondido.
export default function SummaryPage() {
  const navigate = useNavigate()
  const isPro = useGameStore((s) => s.isPro)
  const stats = useGameStore((s) => s.questionStats)
  const career = careerById(useGameStore((s) => s.careerId))
  const [onlyMissed, setOnlyMissed] = useState(false)

  const all = careerQuestions(career)
  const missed = (q: Question) => !!stats[q.id] && stats[q.id].correct < stats[q.id].seen
  const visible = isPro ? all : all.filter((q) => stats[q.id])
  const missedCount = visible.filter(missed).length
  // Sem nenhum erro na lista, o filtro deixa de valer
  const filtered = onlyMissed && missedCount > 0
  const shown = filtered ? visible.filter(missed) : visible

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
          <h1 className="screen-heading">Resumo de véspera</h1>
          <p className="screen-sub">
            {career.label}: {visible.length.toLocaleString('pt-BR')} de {all.length.toLocaleString('pt-BR')} pontos para reler
            antes da prova.
          </p>
        </div>
      </div>

      {visible.length > 0 && (
        <div className="summary-tools no-print">
          <div role="group" aria-label="O que mostrar">
            <button type="button" className={`swatch-btn${filtered ? '' : ' active'}`} aria-pressed={!filtered} onClick={() => setOnlyMissed(false)}>
              Tudo
            </button>
            <button
              type="button"
              className={`swatch-btn${filtered ? ' active' : ''}`}
              aria-pressed={filtered}
              disabled={missedCount === 0}
              onClick={() => setOnlyMissed(true)}
            >
              Só o que errei ({missedCount})
            </button>
          </div>
          <button type="button" className="quiet-btn" onClick={printAll}>
            <Icon name="print" /> Imprimir ou salvar em PDF
          </button>
        </div>
      )}

      {career.topics.map((topicId) => {
        const groups = new Map<string, Question[]>()
        for (const q of shown) {
          if (q.topicId === topicId) groups.set(q.assunto, [...(groups.get(q.assunto) ?? []), q])
        }
        if (groups.size === 0) return null
        const count = [...groups.values()].reduce((n, list) => n + list.length, 0)
        return (
          <details key={topicId} className="summary-topic">
            <summary>
              {topicById(topicId).subject}
              <small>
                {count} {count === 1 ? 'ponto' : 'pontos'}
              </small>
            </summary>
            {[...groups].map(([assunto, list]) => (
              <section key={assunto}>
                <h2>{assunto}</h2>
                <ul>
                  {list.map((q) => (
                    <li key={q.id} className={missed(q) ? 'missed' : undefined}>
                      <strong>{q.tip}</strong>
                      <p>{q.explanation}</p>
                      <small>
                        {missed(q) && <span className="review-mark wrong">Você errou. </span>}
                        {q.source}
                      </small>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </details>
        )
      })}

      {!isPro && (
        <section className="panel no-print">
          <h2>{visible.length > 0 ? 'O resumo cresce com o seu estudo' : 'O resumo começa vazio'}</h2>
          <p>Aqui entram os pontos das questões que você já respondeu. No Pro, ele traz a trilha inteira.</p>
          <div className="btn-row">
            <button type="button" className="primary-3d-btn" onClick={() => navigate('/quiz')}>
              Resolver questões
            </button>
            <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
              Ver o resumo completo
            </button>
          </div>
        </section>
      )}
    </section>
  )
}
