import { useCallback, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { careerById, careerModels } from '../data/careers'
import { QUESTION_XP, questionById, statKey, topicById, type Question, type TopicId } from '../data/questions'
import { canStartFull, PASS_PERCENT } from '../data/trailNodes'
import { localDay } from '../utils/day'
import {
  drawCalc,
  drawMockExam,
  drawReinforcement,
  drawTopicBattery,
  pick,
  trainingPool,
  type TrainingFilter,
} from '../utils/diagnosis'
import { drawFullExam, failures, gradeExam, hasPenalty, type MockDraft, type MockResult } from '../utils/exam'
import ExamReport from '../components/exam/ExamReport'
import { canStartMock, nextTopic, trailProgress } from '../utils/progress'
import { dueIds } from '../utils/review'
import { useGameStore } from '../store/useGameStore'
import QuestionCard from '../components/quiz/QuestionCard'
import MockExam from '../components/quiz/MockExam'
import ShareResult from '../components/quiz/ShareResult'
import MockReview from '../components/quiz/MockReview'
import { useFeedback } from '../hooks/useFeedback'
import { asset } from '../utils/asset'

interface Battery {
  mode: 'topic' | 'review' | 'mock' | 'full' | 'reinforcement' | 'training' | 'calc'
  topicId?: TopicId
  questions: Question[]
  // Simulado retomado de onde parou
  draft?: MockDraft
}

const MAX_TRAINING = 30
const CALC_SIZE = 10

const FINISHED_LABEL: Record<Battery['mode'], string> = {
  topic: '🔥 BATERIA CONCLUÍDA',
  review: '🎯 REVISÃO CONCLUÍDA',
  mock: '🏆 SIMULADO CONCLUÍDO',
  full: '📝 SIMULADO COMPLETO CONCLUÍDO',
  reinforcement: '💪 TREINO DE REFORÇO CONCLUÍDO',
  training: '🎛️ TREINO CONCLUÍDO',
  calc: '🧮 TREINO DE CÁLCULO CONCLUÍDO',
}

// Monta a bateria pelo endereço: ?materia=portugues, ?modo=revisao, ?modo=simulado,
// ?modo=completo, ?modo=calculo com matéria, ?modo=reforco (Pro) ou ?modo=treino com matéria, assunto, filtro e n (Pro).
// Sem parâmetro válido, abre a próxima matéria da Trilha.
function buildBattery(params: URLSearchParams): Battery {
  const { careerId, reviews, questionStats, isPro, lastMockDay, mockHistory, mockDrafts } =
    useGameStore.getState()
  const career = careerById(careerId)
  const progress = trailProgress(career, questionStats)
  const mode = params.get('modo')

  if (mode === 'revisao') {
    const due = dueIds(reviews, localDay()).flatMap((id) => questionById(id) ?? [])
    return { mode: 'review', questions: due }
  }
  if (mode === 'simulado' || mode === 'completo') {
    const draft = mode === 'completo' ? mockDrafts.full : mockDrafts.short
    if (draft?.careerId === career.id) {
      const questions = draft.ids.flatMap((id) => questionById(id) ?? [])
      // Uma questão retirada do banco invalida o rascunho
      if (questions.length === draft.answers.length) {
        return { mode: mode === 'completo' ? 'full' : 'mock', questions, draft }
      }
    }
  }
  if (mode === 'completo' && canStartFull(career, { isPro, mockHistory })) {
    return { mode: 'full', questions: drawFullExam(career, questionStats) }
  }
  if (mode === 'simulado' && canStartMock(progress, { isPro, lastMockDay }, localDay())) {
    return { mode: 'mock', questions: drawMockExam(career) }
  }
  if (mode === 'reforco' && isPro) {
    const weak = drawReinforcement(career, questionStats)
    if (weak.length > 0) return { mode: 'reinforcement', questions: weak }
  }
  if (mode === 'treino' && isPro) {
    const pool = trainingPool(career, questionStats, {
      topicId: params.get('materia') ?? '',
      assunto: params.get('assunto') ?? '',
      filter: (params.get('filtro') ?? 'todas') as TrainingFilter,
    })
    const amount = Math.min(MAX_TRAINING, Math.max(1, Number(params.get('n')) || 10))
    if (pool.length > 0) return { mode: 'training', questions: pick(pool, questionStats, amount) }
  }
  if (mode === 'calculo') {
    const calc = drawCalc(career, questionStats, CALC_SIZE, params.get('materia') ?? '')
    if (calc.length > 0) return { mode: 'calc', questions: calc }
  }
  const asked = career.topics.find((id) => id === params.get('materia'))
  const topicId = asked ?? nextTopic(progress) ?? career.topics[0]
  return { mode: 'topic', topicId, questions: drawTopicBattery(career, topicId, questionStats) }
}

// Trocar de bateria pelo endereço recomeça a tela do zero
export default function QuizPage() {
  const [params] = useSearchParams()
  return <QuizSession key={params.toString()} params={params} />
}

function QuizSession({ params }: { params: URLSearchParams }) {
  const navigate = useNavigate()
  const fx = useFeedback()
  const [{ mode, topicId, questions, draft }] = useState(() => buildBattery(params))

  const {
    streak,
    xpQuestionIds,
    reviews,
    recordAnswer,
    questionStats,
    isPro,
    completeBattery,
  } = useGameStore()

  const [index, setIndex] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [sessionXp, setSessionXp] = useState(0)
  const [finished, setFinished] = useState(false)
  const [result, setResult] = useState<MockResult | null>(null)
  const [mockAnswers, setMockAnswers] = useState<(string | null)[]>([])
  const [career] = useState(() => careerById(useGameStore.getState().careerId))
  const penalty = hasPenalty(career)

  const progress = topicId && trailProgress(career, questionStats)
  const topic = progress && progress.find((p) => p.topicId === topicId)
  // Etapa desta bateria, fixada na abertura porque responder muda o progresso
  const [stage] = useState(() => (topic && topic.stagesDone < topic.stages ? topic.stagesDone + 1 : null))

  const isMock = mode === 'mock' || mode === 'full'
  const kind = mode === 'full' ? 'full' : 'short'

  const saveDraft = useCallback(
    (answers: (string | null)[], left: number) =>
      useGameStore
        .getState()
        .saveMockDraft(kind, { careerId: career.id, ids: questions.map((q) => q.id), answers, left }),
    [kind, career, questions],
  )

  const isLast = index === questions.length - 1
  // No simulado, questão em branco também conta no total
  const base = isMock ? questions.length : answeredCount
  const accuracy = base > 0 ? Math.round((correctCount / base) * 100) : 0
  const dueCount = dueIds(reviews, localDay()).length

  function handleAnswer(correct: boolean, xp: number) {
    const gained = recordAnswer(questions[index], correct, xp)
    setAnsweredCount((c) => c + 1)
    fx(correct ? (gained > QUESTION_XP ? 'bonus' : 'correct') : 'wrong')
    if (correct) {
      setCorrectCount((c) => c + 1)
      setSessionXp((x) => x + gained)
    }
    return gained
  }

  function handleNext() {
    if (isLast) {
      completeBattery()
      setFinished(true)
      fx(accuracy >= PASS_PERCENT ? 'batteryComplete' : 'tap')
    } else {
      setIndex((i) => i + 1)
    }
  }

  // Na prova completa, vale a nota mínima do edital, e não o percentual de acertos
  function examPassed(graded: MockResult, percent: number) {
    return graded.full ? failures(career, graded).length === 0 : percent >= PASS_PERCENT
  }

  // Entrega do simulado: registra só o que foi respondido
  function finishMock(answers: (string | null)[]) {
    const graded = gradeExam(career, questions, answers, mode === 'full', localDay())
    const { correct } = graded
    let xp = 0
    questions.forEach((q, i) => {
      if (answers[i] === null) return
      xp += recordAnswer(q, answers[i] === q.answer, QUESTION_XP)
    })
    const percent = Math.round((correct / questions.length) * 100)
    setMockAnswers(answers)
    setAnsweredCount(answers.filter((a) => a !== null).length)
    setCorrectCount(correct)
    setSessionXp(xp)
    // Só o simulado rápido conta para o limite de um por dia
    completeBattery({ mock: mode === 'mock' })
    useGameStore.getState().addMockResult(graded)
    useGameStore.getState().saveMockDraft(kind, null)
    setResult(graded)
    setFinished(true)
    fx(examPassed(graded, percent) ? 'batteryComplete' : 'tap')
  }

  // Continua na matéria até ela acabar. Depois passa para a próxima da Trilha.
  function nextStep() {
    if (!progress || !topic) return null
    const id = topic.complete ? nextTopic(progress) : topic.topicId
    const next = progress.find((p) => p.topicId === id)
    if (!next) return null
    const name = topicById(next.topicId).caption
    const label =
      next.stagesDone < next.stages
        ? `${name}: etapa ${next.stagesDone + 1} de ${next.stages}`
        : `Refazer os erros de ${name}`
    // O número no endereço muda a cada bateria, e por isso a tela recomeça
    return { label, go: () => navigate(`/quiz?materia=${id}&t=${Date.now()}`, { replace: true }) }
  }

  const topBar = (
    <div className="quiz-top-bar">
      <button
        type="button"
        className="quiz-close-btn"
        onClick={() => navigate('/')}
        title="Sair da bateria"
        aria-label="Sair da bateria"
      >
        ✕
      </button>
      <div className="stories-segments">
        {mode !== 'full' && questions.map((q, i) => {
          const state = i < index || (finished && (isMock || i <= index)) ? ' completed' : i === index ? ' active' : ''
          return (
            <div key={q.id} className={`story-segment${state}`}>
              <div className="story-segment-fill" />
            </div>
          )
        })}
      </div>
    </div>
  )

  if (questions.length === 0) {
    return (
      <section className="app-screen active" id="screen-quiz" aria-label="Nenhum erro para revisar">
        <article className="story-quiz-card" style={{ alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 900 }}>Nenhum erro para revisar hoje</h2>
          <button type="button" className="primary-3d-btn" onClick={() => navigate('/')}>
            Voltar para a Trilha
          </button>
        </article>
      </section>
    )
  }

  if (finished) {
    const passed = result ? examPassed(result, accuracy) : accuracy >= PASS_PERCENT
    const nextStage = nextStep()
    let summary = 'Bom aproveitamento. Continue assim na próxima bateria.'
    if (mode === 'topic') {
      const name = topicById(topicId!).subject
      const { complete, seen, total, percent } = topic!
      if (complete) summary = `Você concluiu ${name}: ${total} questões feitas, com ${percent}% de acerto.`
      else if (seen < total) summary = `Você já fez ${seen} das ${total} questões de ${name}. A próxima etapa traz questões novas.`
      else summary = `Você viu todas as ${total} questões de ${name}. Refaça as que errou até chegar a ${PASS_PERCENT}%.`
    } else if (mode === 'review') {
      summary = 'O que você acertou volta daqui a alguns dias. O que errou continua na lista de hoje.'
    } else if (mode === 'calc') {
      summary = 'Cada treino traz números novos. O gabarito e a conta aparecem depois de cada resposta.'
    } else if (mode === 'reinforcement' || mode === 'training') {
      summary = 'Seu diagnóstico já foi atualizado com as respostas deste treino.'
    } else if (mode === 'full') {
      summary = passed
        ? 'Você passou das notas mínimas. Agora o trabalho é subir a nota.'
        : 'Veja abaixo o que eliminaria você e por onde começar a recuperar pontos.'
    } else if (!passed) {
      summary = 'O simulado mostrou o que falta reforçar. Comece pelos erros desta bateria.'
    }
    return (
      <section className="app-screen active" id="screen-quiz" aria-label="Bateria concluída">
        {topBar}
        <div className="lesson-complete-modal visible">
          <div className="celebrate-lumi-box">
            <img
              src={asset(passed ? '/assets/lumi-celebrate.webp' : '/assets/lumi-coach.webp')}
              alt={passed ? 'Lumi comemorando' : 'Lumi orientando a revisão'}
            />
          </div>
          <span className="story-pillar-badge workout">{FINISHED_LABEL[mode]}</span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900 }}>{passed ? 'Bom trabalho!' : 'Hora de revisar'}</h2>
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
              maxWidth: 380,
              fontWeight: 600,
            }}
          >
            {summary}
          </p>

          <div className="reward-stats-grid">
            <div className="reward-stat-box">
              <div className="reward-stat-label">XP ganho</div>
              <div className="reward-stat-val">+{sessionXp} XP</div>
            </div>
            <div className="reward-stat-box">
              <div className="reward-stat-label">Ofensiva</div>
              <div className="reward-stat-val">🔥 {streak}d</div>
            </div>
            <div className="reward-stat-box">
              <div className="reward-stat-label">Aproveitamento</div>
              <div className="reward-stat-val">{accuracy}%</div>
            </div>
          </div>

          {result && (
            <p className="mock-score">
              {correctCount} certas • {answeredCount - correctCount} erradas • {questions.length - answeredCount} em
              branco
              <strong>
                Nota: {result.score} de {result.total}
                {penalty && ' (cada erro anulou um acerto)'}
              </strong>
            </p>
          )}

          {result && (mode === 'full' || isPro) && <ExamReport result={result} />}

          {mode === 'topic' && nextStage && (
            <button type="button" className="primary-3d-btn" onClick={nextStage.go}>
              {nextStage.label} ➔
            </button>
          )}
          {mode === 'calc' && (
            <button
              type="button"
              className="primary-3d-btn"
              onClick={() =>
                navigate(`/quiz?modo=calculo&materia=${params.get('materia') ?? ''}&t=${Date.now()}`, { replace: true })
              }
            >
              Mais {CALC_SIZE} com números novos ➔
            </button>
          )}
          {mode === 'topic' && careerModels(career).some((m) => m.topicId === topicId) && (
            <button
              type="button"
              className="primary-3d-btn gold"
              onClick={() => navigate(`/quiz?modo=calculo&materia=${topicId}`, { replace: true })}
            >
              🧮 Treinar cálculo de {topicById(topicId!).caption}
            </button>
          )}
          {dueCount > 0 && mode !== 'review' && (
            <button type="button" className={`primary-3d-btn${mode === 'topic' ? ' gold' : ''}`} onClick={() => navigate('/quiz?modo=revisao')}>
              Revisar meus erros ({dueCount})
            </button>
          )}
          <button type="button" className="primary-3d-btn emerald" onClick={() => navigate('/')}>
            Voltar para a Trilha do Edital 🏆
          </button>

          {isMock && (
            <>
              <ShareResult
                text={`Acertei ${correctCount} de ${questions.length} no simulado ${career.label} do Studyloom.`}
              />
              <MockReview questions={questions} answers={mockAnswers} />
            </>
          )}
        </div>
      </section>
    )
  }

  if (isMock) {
    return (
      <section className="app-screen active" id="screen-quiz" aria-label="Simulado">
        <MockExam
          questions={questions}
          penalty={penalty}
          initialAnswers={draft?.answers ?? questions.map(() => null)}
          seconds={
            draft?.left ??
            (mode === 'full' && career.fullExam
              ? career.fullExam.minutes * 60
              : questions.reduce((sum, q) => sum + q.timeLimit, 0))
          }
          onSave={saveDraft}
          onFinish={finishMock}
        />
      </section>
    )
  }

  let nextLabel = 'Próxima Questão ➔'
  if (isLast) nextLabel = 'Concluir Bateria & Ver Desempenho 🏆'

  return (
    <section className="app-screen active" id="screen-quiz" aria-label="Bateria de questões">
      {topBar}
      {topic && (
        <p className="stage-line">
          {stage ? `Etapa ${stage} de ${topic.stages}` : 'Revisão'} • {topic.total} questões em{' '}
          {topicById(topic.topicId).subject}
        </p>
      )}
      <QuestionCard
        key={index}
        question={questions[index]}
        index={index}
        total={questions.length}
        nextLabel={nextLabel}
        xpAvailable={!xpQuestionIds.includes(statKey(questions[index].id))}
        onAnswer={handleAnswer}
        onNext={handleNext}
      />
    </section>
  )
}