import { useNavigate } from 'react-router-dom'
import { careerById, careerModels, careerQuestions } from '../../data/careers'
import { topicById } from '../../data/questions'
import { useGameStore } from '../../store/useGameStore'
import { daysBetween, localDay } from '../../utils/day'
import { diagnoseTopics } from '../../utils/diagnosis'
import { canStartMock, mockUnlocked, nextTopic, trailProgress } from '../../utils/progress'
import { dueIds } from '../../utils/review'

interface Step {
  icon: string
  label: string
  done: boolean
  to: string
}

// O que estudar hoje, na ordem: erros vencidos, matéria do dia e simulado
export default function StudyPlan() {
  const navigate = useNavigate()
  const { careerId, reviews, questionStats, isPro, lastMockDay, lastStudyDay, mockHistory } = useGameStore()
  const career = careerById(careerId)
  const today = localDay()
  const due = dueIds(reviews, today).length

  const progress = trailProgress(career, questionStats)

  // Com a Trilha concluída, volta para a matéria de pior desempenho
  const weakest = diagnoseTopics(career, questionStats).sort((a, b) => (a.percent ?? 0) - (b.percent ?? 0))[0].topic.id
  const topicId = nextTopic(progress) ?? weakest
  const { stages, stagesDone } = progress.find((p) => p.topicId === topicId)!
  const stage = stagesDone < stages ? `, etapa ${stagesDone + 1} de ${stages}` : ''

  const studied = lastStudyDay === today
  const steps: Step[] = [
    {
      icon: '🎯',
      label: due > 0 ? `Revisar ${due} ${due === 1 ? 'erro' : 'erros'}` : 'Revisão de erros em dia',
      done: due === 0,
      to: due > 0 ? '/quiz?modo=revisao' : '/erros',
    },
    {
      icon: '📚',
      label: studied
        ? `Bateria do dia feita. Próxima: ${topicById(topicId).caption}${stage}`
        : `${topicById(topicId).subject}${stage}`,
      done: studied,
      to: `/quiz?materia=${topicId}`,
    },
  ]
  if (mockUnlocked(progress)) {
    steps.push({
      icon: '🏆',
      label: 'Simulado',
      done: lastMockDay === today,
      to: canStartMock(progress, { isPro, lastMockDay }, today) ? '/quiz?modo=simulado' : '/',
    })
  }

  const pool = careerQuestions(career)
  const unseen = pool.filter((q) => !questionStats[q.id]).length
  const days = career.examDate ? daysBetween(today, career.examDate) : 0
  let pace = `Você já viu ${pool.length - unseen} das ${pool.length} questões desta trilha.`
  if (unseen > 0 && days > 0) {
    const perDay = Math.ceil(unseen / days)
    pace += ` Para ver todas até a prova: ${perDay} ${perDay === 1 ? 'nova' : 'novas'} por dia.`
  }

  return (
    <div className="study-plan">
      <h2>📋 Plano de hoje</h2>
      {steps.map((s) => (
        <button key={s.icon} type="button" className={s.done ? 'done' : ''} onClick={() => navigate(s.to)}>
          <span>{s.done ? '✅' : s.icon}</span>
          <span>{s.label}</span>
          <span aria-hidden="true">➔</span>
        </button>
      ))}
      {career.fullExam && (
        <button type="button" onClick={() => navigate('/prova')}>
          <span>📝</span>
          <span>{mockHistory.some((h) => h.full) ? 'Simulado completo e evolução' : 'Descubra sua nota: simulado completo'}</span>
          <span aria-hidden="true">➔</span>
        </button>
      )}
      {careerModels(career).length > 0 && (
        <button type="button" onClick={() => navigate('/quiz?modo=calculo')}>
          <span>🧮</span>
          <span>Treino de cálculo, com números novos a cada vez</span>
          <span aria-hidden="true">➔</span>
        </button>
      )}
      <p>{pace}</p>
    </div>
  )
}
