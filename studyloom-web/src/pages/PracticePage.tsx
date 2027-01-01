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
          <h1 className="screen-heading">🎯 Caderno de Erros &amp; Lei Seca</h1>
          <p className="screen-sub">
            Revise o que você errou, no intervalo certo para fixar
          </p>
        </div>
      </div>

      <div className="practice-hero-banner">
        <div className="practice-hero-lumi">
          <img src={asset('/assets/lumi-coach.webp')} alt="Lumi Mentora" />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: '0.74rem',
              fontWeight: 900,
              color: 'var(--orange-400)',
              textTransform: 'uppercase',
            }}
          >
            🦊 Revisão com a Lumi
          </div>
          <div style={{ fontSize: '0.96rem', fontWeight: 800, marginTop: 4 }}>
            {dueCount > 0
              ? `"Você tem ${dueCount} ${dueCount === 1 ? 'questão' : 'questões'} para revisar hoje."`
              : errors.length > 0
                ? '"Revisão de hoje em dia! As próximas questões voltam na data marcada abaixo."'
                : '"Quando você errar uma questão, ela aparece aqui e volta em 1, 3 e 7 dias."'}
          </div>
          <button
            type="button"
            className="primary-3d-btn"
            style={{ marginTop: 12, width: 'auto' }}
            onClick={() => navigate(dueCount > 0 ? '/quiz?modo=revisao' : '/quiz')}
          >
            {dueCount > 0 ? `🎯 Revisar agora (${dueCount})` : '⏱️ Resolver Questões'}
          </button>
        </div>
      </div>

      {errors.length > 0 && (
        <>
          <div className="section-block-title">
            <span>📒 Meus Erros ({errors.length})</span>
          </div>
          {errors.map(({ question, due }) => (
            <details key={question.id} className="review-item">
              <summary>
                {topicById(question.topicId).icon} {question.assunto}: {question.question}{' '}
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
        <span>⚠️ Pegadinhas Clássicas de Prova</span>
        <span style={{ color: 'var(--orange-400)' }}>Revisão Rápida</span>
      </div>

      {weakPoints.map((wp) => (
        <div key={wp.id} className="weak-point-card">
          <div className="wp-top">
            <span style={{ fontWeight: 900, fontSize: '0.95rem' }}>{wp.title}</span>
            <span className="wp-badge-err">{wp.badge}</span>
          </div>
          <div className="wp-compare-grid">
            <div className="wp-box-wrong">
              ❌ <strong>Pegadinha da Banca:</strong> {wp.trap}
            </div>
            <div className="wp-box-right">
              ✅ <strong>Gabarito Lumi:</strong> {wp.answer}
            </div>
          </div>
        </div>
      ))}

      <div className="section-block-title">
        <span>🃏 Flashcards de Véspera de Prova (Clique para Virar)</span>
        <span style={{ color: 'var(--emerald-400)' }}>Memorização Ativa</span>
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
                  <div style={{ fontSize: '0.82rem', fontWeight: 900, color: 'var(--emerald-400)' }}>
                    {card.backTitle}
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {card.backText}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: '2rem' }}>{card.icon}</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 900 }}>{card.frontLabel}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    Clique p/ virar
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