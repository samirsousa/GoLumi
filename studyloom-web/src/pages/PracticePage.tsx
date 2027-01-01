import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { flashcards, weakPoints } from '../data/errorNotebook'
import { questionById, topicById } from '../data/questions'
import { useGameStore } from '../store/useGameStore'
import { pressable } from '../utils/a11y'
import { localDay } from '../utils/day'
import { dueIds } from '../utils/review'
import { useFeedback } from '../hooks/useFeedback'
import { asset } from '../utils/asset'

export default function PracticePage() {
  const navigate = useNavigate()
  const [flipped, setFlipped] = useState<Set<string>>(new Set())
  const fx = useFeedback()
  const reviews = useGameStore((s) => s.reviews)
  const today = localDay()
  const dueCount = dueIds(reviews, today).length
  const errors = Object.entries(reviews)
    .flatMap(([id, item]) => {
      const question = questionById(id)
      return question ? [{ question, due: item.due }] : []
    })
    .sort((a, b) => a.due.localeCompare(b.due))

  function toggleCard(id: string) {
    fx('tap')
    setFlipped((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section className="app-screen active" id="screen-practice" aria-label="Caderno de Erros e Flashcards">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">Caderno de erros</h1>
          <p className="screen-sub">O que você erra volta em 1, 3 e 7 dias, até fixar.</p>
        </div>
      </div>

      <section className="panel practice-now">
        <img src={asset('/assets/lumi-coach.webp')} alt="" />
        <div>
          <h2>
            {dueCount > 0
              ? `${dueCount} ${dueCount === 1 ? 'questão' : 'questões'} para revisar hoje`
              : errors.length > 0
                ? 'Revisão de hoje em dia'
                : 'Nenhum erro ainda'}
          </h2>
          <p>
            {dueCount > 0
              ? 'Acertando hoje, cada uma volta daqui a mais tempo.'
              : errors.length > 0
                ? 'As próximas voltam na data marcada abaixo.'
                : 'Quando você errar uma questão, ela aparece aqui.'}
          </p>
          <button
            type="button"
            className="primary-3d-btn"
            onClick={() => navigate(dueCount > 0 ? '/quiz?modo=revisao' : '/quiz')}
          >
            {dueCount > 0 ? `Revisar agora (${dueCount})` : 'Resolver questões'}
          </button>
        </div>
      </section>

      {errors.length > 0 && (
        <>
          <div className="section-block-title">
            Meus erros ({errors.length})
          </div>
          {errors.map(({ question, due }) => (
            <details key={question.id} className="review-item">
              <summary>
                {topicById(question.topicId).caption}, {question.assunto}: {question.question}{' '}
                <span className="review-due">
                  {due <= today ? 'Revisar hoje' : `Volta em ${due.split('-').reverse().slice(0, 2).join('/')}`}
                </span>
              </summary>
              <p>{question.explanation}</p>
            </details>
          ))}
        </>
      )}

      <div className="section-block-title">
        Pegadinhas clássicas
      </div>

      {weakPoints.map((wp) => (
        <div key={wp.id} className="weak-point-card">
          <div className="wp-top">
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>{wp.title}</span>
            <span className="wp-badge-err">{wp.badge}</span>
          </div>
          <div className="wp-compare-grid">
            <div className="wp-box-wrong">
              <strong>A pegadinha:</strong> {wp.trap}
            </div>
            <div className="wp-box-right">
              <strong>O certo:</strong> {wp.answer}
            </div>
          </div>
        </div>
      ))}

      <div className="section-block-title">
        Cartões de memória
      </div>

      <div className="flashcards-carousel">
        {flashcards.map((card) => {
          const isFlipped = flipped.has(card.id)
          return (
            <div
              key={card.id}
              className={`macro-flashcard${isFlipped ? ' flipped' : ''}`}
              {...pressable(() => toggleCard(card.id))}
            >
              {isFlipped ? (
                <>
                  <div style={{ fontSize: '0.87rem', fontWeight: 800, color: 'var(--emerald-400)' }}>
                    {card.backTitle}
                  </div>
                  <div
                    style={{
                      fontSize: '0.81rem',
                      fontWeight: 600,
                      lineHeight: 1.35,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {card.backText}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800 }}>{card.frontLabel}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Toque para ver
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}