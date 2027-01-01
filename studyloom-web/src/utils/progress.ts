import { careerQuestions, type Career } from '../data/careers'
import type { TopicId } from '../data/questions'
import { PASS_PERCENT } from '../data/trailNodes'
import { BATTERY_SIZE, type StatsMap } from './diagnosis'

export interface TopicProgress {
  topicId: TopicId
  // Questões da matéria no concurso e quantas o aluno já respondeu
  total: number
  seen: number
  stages: number
  stagesDone: number
  // Das questões já vistas, quantas foram acertadas ao menos uma vez
  percent: number
  complete: boolean
}

// Cada etapa é uma bateria. A matéria só termina com todas as questões vistas e o aproveitamento mínimo.
export function trailProgress(career: Career, stats: StatsMap): TopicProgress[] {
  const pool = careerQuestions(career)
  return career.topics.map((topicId) => {
    const questions = pool.filter((q) => q.topicId === topicId)
    const seenList = questions.filter((q) => stats[q.id])
    const right = seenList.filter((q) => stats[q.id].correct > 0).length
    const total = questions.length
    const seen = seenList.length
    const stages = Math.ceil(total / BATTERY_SIZE)
    const percent = seen > 0 ? Math.floor((right / seen) * 100) : 0
    return {
      topicId,
      total,
      seen,
      stages,
      stagesDone: seen === total ? stages : Math.floor(seen / BATTERY_SIZE),
      percent,
      complete: seen === total && percent >= PASS_PERCENT,
    }
  })
}

// Alterna as matérias: vem a que tem menos etapas feitas e, no empate, a primeira da Trilha
export function nextTopic(progress: TopicProgress[]): TopicId | null {
  const open = progress.filter((p) => !p.complete)
  if (open.length === 0) return null
  return open.reduce((best, p) => (p.stagesDone < best.stagesDone ? p : best)).topicId
}

// O simulado rápido abre com a primeira etapa de cada matéria feita
export function mockUnlocked(progress: TopicProgress[]) {
  return progress.every((p) => p.stagesDone > 0)
}

// Sem o Pro, um simulado por dia
export function canStartMock(
  progress: TopicProgress[],
  s: { isPro: boolean; lastMockDay: string | null },
  today: string,
) {
  return mockUnlocked(progress) && (s.isPro || s.lastMockDay !== today)
}
