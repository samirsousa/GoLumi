import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { careerModels, type Career } from '../../data/careers'
import { topicById } from '../../data/questions'
import { lumiTrailSpeeches } from '../../data/trailNodes'
import { triggerFeedback } from '../../hooks/useFeedback'
import { useLeague } from '../../hooks/useLeague'
import { useGameStore } from '../../store/useGameStore'
import { pressable } from '../../utils/a11y'
import { localDay } from '../../utils/day'
import { BATTERY_SIZE, diagnoseTopics } from '../../utils/diagnosis'
import { canStartMock, mockUnlocked, nextTopic, type TopicProgress } from '../../utils/progress'
import { dueIds } from '../../utils/review'
import LumiAvatar from '../lumi/LumiAvatar'
import Icon, { type IconName } from '../ui/Icon'

interface Task {
  icon: IconName
  label: string
  to: string
}

// O que fazer agora, em uma ação só, e o resto em uma lista discreta
export default function NextUp({ career, progress }: { career: Career; progress: TopicProgress[] }) {
  const navigate = useNavigate()
  const { reviews, questionStats, isPro, lastMockDay, lastStudyDay, mockHistory } = useGameStore()
  const { weekXp, weekGoal } = useLeague()
  const [speech, setSpeech] = useState(0)
  const speeches = lumiTrailSpeeches(weekXp, weekGoal)
  const today = localDay()
  const due = dueIds(reviews, today).length

  // Com a Trilha concluída, volta para a matéria de pior desempenho
  const weakest = diagnoseTopics(career, questionStats).sort((a, b) => (a.percent ?? 0) - (b.percent ?? 0))[0].topic.id
  const topicId = nextTopic(progress) ?? weakest
  const topic = topicById(topicId)
  const { stages, stagesDone } = progress.find((p) => p.topicId === topicId)!
  const stage = stagesDone < stages ? `Etapa ${stagesDone + 1} de ${stages}` : 'Refazer os erros'
  const study: Task = { icon: 'route', label: `${topic.subject}: ${stage.toLowerCase()}`, to: `/quiz?materia=${topicId}` }

  const rest: Task[] = []
  if (due > 0) rest.push(study)
  if (canStartMock(progress, { isPro, lastMockDay }, today)) {
    rest.push({ icon: 'clock', label: 'Simulado rápido de 24 questões', to: '/quiz?modo=simulado' })
  }
  if (career.fullExam) {
    rest.push({
      icon: 'clipboard',
      label: mockHistory.some((h) => h.full) ? 'Simulado completo e evolução' : 'Descobrir minha nota no simulado completo',
      to: '/prova',
    })
  }
  if (careerModels(career).length > 0) {
    rest.push({ icon: 'calculator', label: 'Treinar cálculo com números novos', to: '/quiz?modo=calculo' })
  }

  return (
    <section className="next-up" aria-label="O que estudar agora">
      <div className="next-main">
        <div>
          <p className="next-context">
            {due > 0
              ? 'Antes de avançar, revise o que você errou'
              : lastStudyDay === today
                ? 'Bateria de hoje feita. Quer continuar?'
                : 'Comece por aqui'}
          </p>
          <h2>{due > 0 ? `${due} ${due === 1 ? 'questão volta' : 'questões voltam'} hoje` : topic.subject}</h2>
          <p>{due > 0 ? 'Elas voltam em 1, 3 e 7 dias, até você fixar.' : `${stage}, com ${BATTERY_SIZE} questões`}</p>
          <button
            type="button"
            className="primary-3d-btn"
            onClick={() => navigate(due > 0 ? '/quiz?modo=revisao' : study.to)}
          >
            {due > 0 ? 'Revisar agora' : stagesDone < stages ? `Começar etapa ${stagesDone + 1}` : 'Refazer os erros'}
          </button>
        </div>
        <div
          className="next-lumi"
          {...pressable(() => {
            triggerFeedback('tap')
            setSpeech((i) => (i + 1) % speeches.length)
          }, 'Ouvir outra dica da Lumi')}
        >
          <LumiAvatar alt="Lumi" />
          <p aria-live="polite">{speeches[speech]}</p>
        </div>
      </div>
      <ul className="link-list">
        {rest.map((t) => (
          <li key={t.to}>
            <button type="button" onClick={() => navigate(t.to)}>
              <Icon name={t.icon} />
              <span>{t.label}</span>
              <Icon name="chevron" size={18} />
            </button>
          </li>
        ))}
      </ul>
      {!mockUnlocked(progress) && (
        <p className="next-note">
          O simulado rápido abre com a etapa 1 de todas as matérias: {progress.filter((p) => p.stagesDone > 0).length} de{' '}
          {progress.length} feitas.
        </p>
      )}
    </section>
  )
}
