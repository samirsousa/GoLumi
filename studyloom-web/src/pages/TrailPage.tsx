import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { careerById, OUTLOOK_DATE } from '../data/careers'
import {
  buildTrail,
  lumiTrailSpeeches,
  PATH_HEIGHT,
  starsFor,
  trailPath,
  type TrailAction,
} from '../data/trailNodes'
import { daysBetween, localDay } from '../utils/day'
import { canStartMock, mockUnlocked, nextTopic, trailProgress } from '../utils/progress'
import { useLeague } from '../hooks/useLeague'
import { useFeedback } from '../hooks/useFeedback'
import { pressable } from '../utils/a11y'
import { useGameStore } from '../store/useGameStore'
import { useLumiPush } from '../store/useLumiPush'
import StudyPlan from '../components/trail/StudyPlan'
import LumiAvatar from '../components/lumi/LumiAvatar'

export default function TrailPage() {
  const navigate = useNavigate()
  const chestOpened = useGameStore((s) => s.chestOpened)
  const claimChest = useGameStore((s) => s.claimChest)
  const career = careerById(useGameStore((s) => s.careerId))
  const questionStats = useGameStore((s) => s.questionStats)
  const progress = trailProgress(career, questionStats)
  const trailNodes = buildTrail(career)
  const pathPoints = trailPath(trailNodes)
  const unlocked = mockUnlocked(progress)
  const isPro = useGameStore((s) => s.isPro)
  const lastMockDay = useGameStore((s) => s.lastMockDay)
  const mockReady = canStartMock(progress, { isPro, lastMockDay }, localDay())
  const currentTopic = nextTopic(progress)
  const currentIndex = trailNodes.findIndex(({ action }) =>
    currentTopic ? action.type === 'topic' && action.topicId === currentTopic : action.type === 'mock',
  )
  // O caminho acende até a última matéria seguida com ao menos uma etapa feita
  const notStarted = trailNodes.findIndex(
    ({ action }) =>
      action.type === 'mock' ||
      (action.type === 'topic' && !progress.find((p) => p.topicId === action.topicId)?.stagesDone),
  )
  const showPush = useLumiPush((s) => s.show)
  const fx = useFeedback()
  const [speechIdx, setSpeechIdx] = useState(0)
  const { weekXp, weekGoal } = useLeague()
  const speeches = lumiTrailSpeeches(weekXp, weekGoal)
  const daysToExam = career.examDate ? daysBetween(localDay(), career.examDate) : null

  function handleAction(action: TrailAction) {
    if (action.type === 'topic') {
      navigate(`/quiz?materia=${action.topicId}`)
    } else if (action.type === 'mock') {
      if (mockReady) navigate('/quiz?modo=simulado')
      else if (unlocked) showPush('🏆 Você já fez o simulado de hoje. Amanhã tem outro, e no Pro eles são ilimitados.')
      else showPush(`🔒 O simulado abre quando você fizer a primeira etapa das ${career.topics.length} matérias da Trilha.`)
    } else if (claimChest()) {
      fx('reward')
      showPush(`🎁 BAÚ DO APROVADO ABERTO! +50 XP somados à sua semana!`)
    }
  }

  function interactWithLumi() {
    fx('tap')
    setSpeechIdx((i) => (i + 1) % speeches.length)
  }

  return (
    <section className="app-screen active" id="screen-trail" aria-label="A Trilha do Edital">
      <div className="section-header-banner">
        <div>
          <div className="section-phase-tag">{career.icon} SUA TRILHA</div>
          <div className="section-module-title">{career.moduleTitle}</div>
        </div>
        <button
          type="button"
          className="section-practice-btn"
          onClick={() => navigate('/quiz')}
        >
          <span>⏱️</span>
          <span>Resolver Questões</span>
        </button>
      </div>

      {daysToExam !== null && daysToExam >= 0 && (
        <p className="exam-countdown">
          ⏳{' '}
          {daysToExam === 0
            ? 'A prova é hoje. Boa prova!'
            : daysToExam === 1
              ? 'Falta 1 dia para a prova'
              : `Faltam ${daysToExam} dias para a prova`}
        </p>
      )}

      <details className="outlook-note">
        <summary>📅 Situação do concurso: {career.label}</summary>
        <p>{career.outlook}</p>
        <p>
          <strong>A trilha ainda não cobre:</strong> {career.missing}.
        </p>
        <p>Consulta em {OUTLOOK_DATE}. Confirme sempre no site oficial da banca.</p>
      </details>

      <StudyPlan />

      <div className="zigzag-trail">
        <svg
          className="zigzag-svg-bg"
          viewBox={`0 0 320 ${PATH_HEIGHT}`}
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d={`M${pathPoints.join(' L ')}`}
            stroke="var(--border-subtle)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="16 14"
          />
          {notStarted > 0 && (
            <path
              d={`M${pathPoints.slice(0, notStarted + 1).join(' L ')}`}
              stroke="var(--orange-500)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>

        <div
          className="trail-lumi-companion"
          title="Clique na Mentora Lumi!"
          {...pressable(interactWithLumi, 'Conversar com a Mentora Lumi')}
        >
          <div className="trail-lumi-3d-frame">
            <LumiAvatar alt="Mentora Lumi guiando a Trilha do Edital" />
          </div>
          <div className="trail-lumi-mini-speech" aria-live="polite">
            {speeches[speechIdx]}
          </div>
        </div>

        {trailNodes.map((node, i) => {
          const { action } = node
          const active = i === currentIndex
          const locked = action.type === 'mock' && !unlocked
          let kind = 'workout'
          const topic = action.type === 'topic' ? progress.find((p) => p.topicId === action.topicId) : undefined
          let caption = `${node.icon} ${node.caption}`
          if (action.type === 'chest') {
            kind = 'chest'
            if (chestOpened) caption = '🎁 Baú resgatado • volta amanhã'
          } else if (locked) {
            kind = 'locked'
            caption = `🔒 ${node.caption} • faça a etapa 1 de todas as matérias`
          } else if (action.type === 'mock' && !mockReady) {
            caption = '🏆 Simulado feito • volta amanhã'
          } else if (topic?.complete) {
            kind = 'nutrition'
            caption += ` ${starsFor(topic.percent)}`
          }

          return (
            <div
              key={node.id}
              className={`trail-step pos-${node.pos}${active ? ' has-bubble' : ''}`}
            >
              <div className="node-bundle" onClick={() => handleAction(node.action)}>
                {active && <div className="node-start-bubble">⏱️ BATERIA 2X XP</div>}
                <button
                  type="button"
                  className={`zig-node-btn ${kind}`}
                  aria-label={locked ? `${node.ariaLabel}, bloqueado` : node.ariaLabel}
                >
                  {active && <span className="zig-node-ring" />}
                  {node.icon}
                </button>
                <span className="zig-node-caption">
                  {caption}
                  {topic && (
                    <>
                      <small>
                        {topic.stagesDone < topic.stages
                          ? `Etapa ${topic.stagesDone + 1} de ${topic.stages} • ${topic.total} questões`
                          : topic.complete
                            ? `${topic.total} questões feitas`
                            : `Refaça os erros: ${topic.percent}% de acerto`}
                      </small>
                      <span className="zig-node-progress" aria-hidden="true">
                        <span style={{ width: `${Math.round((topic.seen / topic.total) * 100)}%` }} />
                      </span>
                    </>
                  )}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}