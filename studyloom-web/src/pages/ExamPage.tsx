import { useNavigate } from 'react-router-dom'
import MockHistory from '../components/exam/MockHistory'
import TrainingBuilder from '../components/exam/TrainingBuilder'
import { careerById, careerModels, careerQuestions } from '../data/careers'
import { canStartFull } from '../data/trailNodes'
import { useGameStore } from '../store/useGameStore'
import { localDay } from '../utils/day'
import { MOCK_SIZE } from '../utils/diagnosis'
import { hasPenalty, type MockDraft } from '../utils/exam'
import { pastExams } from '../data/pastExams'
import { canStartPast } from '../utils/pastExam'
import { canStartMock, mockUnlocked, trailProgress } from '../utils/progress'

function answered(draft: MockDraft) {
  return draft.answers.filter((a) => a !== null).length
}

// Tudo o que prepara para o dia da prova: simulados, treino montado, evolução e resumo
export default function ExamPage() {
  const navigate = useNavigate()
  const { careerId, isPro, lastMockDay, mockHistory, mockDrafts, questionStats, pastResults, pastDrafts } = useGameStore()
  const career = careerById(careerId)
  const exam = career.fullExam
  const fullDraft = mockDrafts.full?.careerId === career.id ? mockDrafts.full : undefined
  const shortDraft = mockDrafts.short?.careerId === career.id ? mockDrafts.short : undefined
  const fullReady = canStartFull(career, { isPro, mockHistory })
  const progress = trailProgress(career, questionStats)
  const unlocked = mockUnlocked(progress)
  const shortReady = canStartMock(progress, { isPro, lastMockDay }, localDay())
  const totalItems = exam?.blocks.flatMap((b) => Object.values(b.items)).reduce((a, b) => a + b, 0) ?? 0

  const noun = career.format === 'true_false' ? 'itens' : 'questões'
  // Quantas questões da próxima prova ainda são novas para o aluno
  const pool = careerQuestions(career)
  const calcTopics = careerModels(career).map((m) => m.topicId as string)
  const fresh =
    exam?.blocks
      .flatMap((b) => Object.entries(b.items))
      .reduce((n, [id, amount]) => {
        // Matéria de cálculo ganha números novos quando as questões acabam
        if (calcTopics.includes(id)) return n + amount
        const unseen = pool.filter((q) => q.topicId === id && !questionStats[q.id]).length
        return n + Math.min(unseen, amount)
      }, 0) ?? 0

  const official = pastExams.filter((e) => e.careerId === career.id)
  const officialFree = !isPro && official.some((e) => canStartPast(e.id, { isPro, pastResults, pastDrafts }))

  let shortLabel = 'Começar simulado rápido'
  if (shortDraft) shortLabel = `Continuar (${answered(shortDraft)} respondidas)`
  else if (!unlocked) shortLabel = `Faça a etapa 1 das ${career.topics.length} matérias`
  else if (!shortReady) shortLabel = 'Feito hoje. Amanhã tem outro.'

  return (
    <section className="app-screen active" id="screen-exam" aria-label="Rumo à Prova">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">Rumo à prova</h1>
          <p className="screen-sub">Simulados, treino e resumo para {career.label}</p>
        </div>
      </div>

      <div className="diagnosis-card">
        <h2 className="exam-card-title">Simulado completo</h2>
        {exam ? (
          <>
            <p className="exam-text">
              {totalItems} {noun} em {exam.blocks.length} blocos, como no {exam.source}
              {hasPenalty(career) && ', com erro anulando acerto'}. No fim, você vê a nota de cada bloco e se teria sido
              eliminado.
            </p>
            <div className="exam-blocks">
              {exam.blocks.map((b) => (
                <span key={b.label}>
                  {b.label}: {Object.values(b.items).reduce((a, n) => a + n, 0)} {noun}
                  {b.weight && `, peso ${b.weight}`}
                  {b.min && `, mínimo ${b.min}`}
                </span>
              ))}
              <span>
                Conjunto: mínimo {exam.minTotal} de{' '}
                {exam.blocks.reduce(
                  (n, b) => n + Object.values(b.items).reduce((a, v) => a + v, 0) * (b.weight ?? 1),
                  0,
                )}
              </span>
            </div>
            <p className="diagnosis-detail">
              {exam.timeNote}{' '}
              {exam.fixedSplit
                ? 'O número de questões por disciplina é o do edital.'
                : 'O edital fixa só o total de cada bloco. A divisão por matéria é do GoLumi.'}{' '}
              Dá para pausar e continuar depois.
            </p>
            <p className="diagnosis-detail">
              Na próxima prova, {fresh} de {totalItems} {noun} ainda são {noun === 'itens' ? 'novos' : 'novas'} para você.
            </p>
            {fullDraft || fullReady ? (
              <button type="button" className="primary-3d-btn" onClick={() => navigate('/quiz?modo=completo')}>
                {fullDraft
                  ? `Continuar (${answered(fullDraft)} de ${fullDraft.ids.length} respondidas)`
                  : isPro
                    ? 'Começar simulado completo'
                    : 'Fazer o meu simulado grátis'}
              </button>
            ) : (
              <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
                Fazer outro e medir minha evolução
              </button>
            )}
            {!isPro && fullReady && <p className="diagnosis-detail">O primeiro é grátis. No Pro, são ilimitados.</p>}
          </>
        ) : (
          <p className="exam-text">
            Ainda não existe para {career.label}. A prova cobra matérias que a trilha ainda não tem: {career.missing}.
            Até lá, use o simulado rápido e o treino.
          </p>
        )}
      </div>

      <div className="diagnosis-card">
        <h2 className="exam-card-title">Provas oficiais</h2>
        <p className="exam-text">
          {official.length} {official.length === 1 ? 'prova já aplicada' : 'provas já aplicadas'} para treinar. Resolva no
          caderno da banca, marque aqui e receba a nota pelo gabarito definitivo, com os pontos perdidos por matéria.
        </p>
        <button type="button" className="primary-3d-btn emerald" onClick={() => navigate('/provas')}>
          {officialFree ? 'Corrigir uma prova grátis' : 'Ver provas oficiais'}
        </button>
      </div>

      <div className="diagnosis-card">
        <h2 className="exam-card-title">Simulado rápido</h2>
        <p className="exam-text">{MOCK_SIZE} questões de todas as matérias da sua trilha.</p>
        <button
          type="button"
          className="primary-3d-btn emerald"
          disabled={!shortDraft && !shortReady}
          onClick={() => navigate('/quiz?modo=simulado')}
        >
          {shortLabel}
        </button>
      </div>

      <div className="section-block-title">
        <span>Minha evolução</span>
      </div>
      <MockHistory />

      <div className="section-block-title">
        <span>Montar treino</span>
      </div>
      {isPro ? (
        <TrainingBuilder />
      ) : (
        <div className="diagnosis-card">
          <p className="exam-text">
            Escolha a matéria, o assunto e se quer questões novas ou as que você já errou, em treinos de até 30.
          </p>
          <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
            Montar treino no Pro
          </button>
        </div>
      )}

      <div className="section-block-title">
        <span>Resumo de véspera</span>
      </div>
      <div className="diagnosis-card">
        <p className="exam-text">Os macetes e a base legal da sua trilha, por assunto, para reler antes da prova.</p>
        <button type="button" className="primary-3d-btn emerald" onClick={() => navigate('/resumo')}>
          Abrir resumo
        </button>
      </div>
    </section>
  )
}
