import type { Career } from './careers'
import type { MockResult } from '../utils/exam'
import { topicById, type TopicId } from './questions'

export type TrailAction = { type: 'topic'; topicId: TopicId } | { type: 'chest' } | { type: 'mock' }

type NodePos = 'center' | 'left' | 'right' | 'far-left'

export interface TrailNode {
  id: string
  pos: NodePos
  icon: string
  ariaLabel: string
  caption: string
  action: TrailAction
}

// Aproveitamento mínimo para concluir uma matéria da Trilha
export const PASS_PERCENT = 60

// Quantas matérias vêm antes do baú
const CHEST_AFTER = 3
const POSITIONS: NodePos[] = ['center', 'left', 'center', 'right', 'far-left', 'right', 'left']
// Centro de cada posição no desenho do caminho, que tem 320 de largura
const POS_X: Record<NodePos, number> = { center: 160, left: 82, right: 238, 'far-left': 104 }

// Nós da trilha do concurso: matérias, com o baú no meio e o simulado no fim
export function buildTrail(career: Career): TrailNode[] {
  const nodes: Omit<TrailNode, 'pos'>[] = career.topics.map((id) => {
    const topic = topicById(id)
    return {
      id,
      icon: topic.icon,
      ariaLabel: topic.subject,
      caption: topic.caption,
      action: { type: 'topic', topicId: id },
    }
  })
  nodes.splice(CHEST_AFTER, 0, {
    id: 'bau',
    icon: '🎁',
    ariaLabel: 'Baú do Aprovado',
    caption: 'Baú do Aprovado (+50 XP)',
    action: { type: 'chest' },
  })
  nodes.push({
    id: 'simulado',
    icon: '🏆',
    ariaLabel: `Simulado ${career.label}`,
    caption: `Simulado ${career.label}`,
    action: { type: 'mock' },
  })
  return nodes.map((node, i) => ({
    ...node,
    pos: i === nodes.length - 1 ? 'center' : POSITIONS[i % POSITIONS.length],
  }))
}

// Altura do desenho por nó. O SVG estica junto com a trilha.
export const PATH_HEIGHT = 640

// Pontos do caminho atrás dos nós, um por nó, distribuídos na altura
export function trailPath(nodes: TrailNode[]) {
  const step = (PATH_HEIGHT - 75) / (nodes.length - 1)
  return nodes.map((node, i) => `${POS_X[node.pos]} ${Math.round(30 + step * i)}`)
}

export type TopicBest = Partial<Record<TopicId, number>>

export function topicPassed(best: TopicBest, id: TopicId) {
  return (best[id] ?? 0) >= PASS_PERCENT
}

// Ordem de estudo: a primeira matéria da Trilha ainda não concluída
export function nextTopic(career: Career, best: TopicBest): TopicId | null {
  return career.topics.find((id) => !topicPassed(best, id)) ?? null
}

export function mockUnlocked(career: Career, best: TopicBest) {
  return nextTopic(career, best) === null
}

// Sem o Pro, um simulado por dia
export function canStartMock(
  career: Career,
  s: { topicBest: TopicBest; isPro: boolean; lastMockDay: string | null },
  today: string,
) {
  return mockUnlocked(career, s.topicBest) && (s.isPro || s.lastMockDay !== today)
}

// Prova completa: a primeira é grátis, e o Pro faz quantas quiser. Não depende da Trilha concluída.
export function canStartFull(career: Career, s: { isPro: boolean; mockHistory: MockResult[] }) {
  return !!career.fullExam && (s.isPro || !s.mockHistory.some((h) => h.full))
}

export function starsFor(percent: number) {
  if (percent >= 100) return '⭐⭐⭐'
  if (percent >= 80) return '⭐⭐'
  return percent >= PASS_PERCENT ? '⭐' : ''
}

// A última fala usa o XP real da semana
export function lumiTrailSpeeches(weekXp: number, weekGoal: number) {
  return [
    '"Responda rápido p/ ganhar 2x XP! ⚡"',
    '"Errou? A questão volta no Caderno de Erros! 🎯"',
    '"Abra o Baú do Aprovado (+50 XP)! 🎁"',
    weekXp >= weekGoal ? '"Meta da semana batida! 🏆"' : `"Faltam ${weekGoal - weekXp} XP p/ a meta da semana! 🏆"`,
  ]
}
