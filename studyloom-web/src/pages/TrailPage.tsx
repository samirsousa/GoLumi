import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { careerById, OUTLOOK_DATE } from '../data/careers'
import {
  buildTrail,
  canStartMock,
  lumiTrailSpeeches,
  mockUnlocked,
  nextTopic,
  PATH_HEIGHT,
  starsFor,
  topicPassed,
  trailPath,
  type TrailAction,
} from '../data/trailNodes'
import { daysBetween, localDay } from '../utils/day'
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
  const topicBest = useGameStore((s) => s.topicBest)
  const trailNodes = buildTrail(career)
  const pathPoints = trailPath(trailNodes)
  const unlocked = mockUnlocked(career, topicBest)
  const isPro = useGameStore((s) => s.isPro)
  const lastMockDay = useGameStore((s) => s.lastMockDay)
  const mockReady = canStartMock(career, { topicBest, isPro, lastMockDay }, localDay())
  const currentTopic = nextTopic(career, topicBest)
  const currentIndex = trailNodes.findIndex(({ action }) =>
    currentTopic ? action.type === 'topic' && action.topicId === currentTopic : action.type === 'mock',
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
      else showPush(`🔒 O simulado abre quando você concluir as ${career.topics.length} matérias da Trilha com pelo menos 60% de acerto.`)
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
          {currentIndex > 0 && (
            <path
              d={`M${pathPoints.slice(0, currentIndex + 1).join(' L ')}`}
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
          let caption = `${node.icon} ${node.caption}`
          if (action.type === 'chest') {
            kind = 'chest'
            if (chestOpened) caption = '🎁 Baú resgatado • volta amanhã'
          } else if (locked) {
            kind = 'locked'
            caption = `🔒 ${node.caption} • conclua as ${career.topics.length} matérias`
          } else if (action.type === 'mock' && !mockReady) {
            caption = '🏆 Simulado feito • volta amanhã'
          } else if (action.type === 'topic' && topicPassed(topicBest, action.topicId)) {
            kind = 'nutrition'
            caption += ` ${starsFor(topicBest[action.topicId] ?? 0)}`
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
                <span className="zig-node-caption">{caption}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}