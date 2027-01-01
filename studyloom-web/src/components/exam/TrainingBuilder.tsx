import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { careerById, careerQuestions } from '../../data/careers'
import { topicById } from '../../data/questions'
import { useGameStore } from '../../store/useGameStore'
import { trainingPool, type TrainingFilter } from '../../utils/diagnosis'

const SIZES = [10, 20, 30]

// Treino montado pelo aluno: matéria, assunto, situação e quantidade (Pro)
export default function TrainingBuilder() {
  const navigate = useNavigate()
  const stats = useGameStore((s) => s.questionStats)
  const career = careerById(useGameStore((s) => s.careerId))
  const [topicId, setTopicId] = useState('')
  const [assunto, setAssunto] = useState('')
  const [filter, setFilter] = useState<TrainingFilter>('todas')
  const [size, setSize] = useState(10)

  const subjects = [
    ...new Set(
      careerQuestions(career)
        .filter((q) => q.topicId === topicId)
        .map((q) => q.assunto),
    ),
  ].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const available = trainingPool(career, stats, { topicId, assunto, filter }).length

  function start() {
    const params = new URLSearchParams({ modo: 'treino', filtro: filter, n: String(size) })
    if (topicId) params.set('materia', topicId)
    if (assunto) params.set('assunto', assunto)
    navigate(`/quiz?${params}`)
  }

  return (
    <div className="diagnosis-card training-form">
      <label>
        Matéria
        <select
          value={topicId}
          onChange={(e) => {
            setTopicId(e.target.value)
            setAssunto('')
          }}
        >
          <option value="">Todas as matérias</option>
          {career.topics.map((id) => (
            <option key={id} value={id}>
              {topicById(id).subject}
            </option>
          ))}
        </select>
      </label>
      <label>
        Assunto
        <select value={assunto} disabled={!topicId} onChange={(e) => setAssunto(e.target.value)}>
          <option value="">Todos os assuntos</option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label>
        Questões
        <select value={filter} onChange={(e) => setFilter(e.target.value as TrainingFilter)}>
          <option value="todas">Todas</option>
          <option value="novas">Que ainda não vi</option>
          <option value="erradas">Que já errei</option>
        </select>
      </label>
      <label>
        Quantidade
        <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
          {SIZES.map((n) => (
            <option key={n} value={n}>
              Até {n}
            </option>
          ))}
        </select>
      </label>
      <button type="button" className="primary-3d-btn" disabled={available === 0} onClick={start}>
        {available === 0 ? 'Nenhuma questão com esse filtro' : `Começar treino (${Math.min(available, size)})`}
      </button>
    </div>
  )
}
