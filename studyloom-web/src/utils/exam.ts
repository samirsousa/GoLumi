import { careerQuestions, type Career } from '../data/careers'
import { topicById, type Question, type TopicId } from '../data/questions'
import { drawCalc, pick, type StatsMap } from './diagnosis'

export type Answers = (string | null)[]

export interface BlockResult {
  label: string
  min: number
  total: number
  score: number
}

export interface TopicResult {
  topicId: TopicId
  total: number
  correct: number
  wrong: number
}

// Simulado entregue, guardado para mostrar a evolução
export interface MockResult {
  day: string
  careerId: string
  full: boolean
  // Nota máxima possível, já com os pesos
  total: number
  correct: number
  wrong: number
  score: number
  blocks: BlockResult[]
  topics: TopicResult[]
}

// Simulado em andamento. Fechar o app não perde as respostas nem o tempo.
export interface MockDraft {
  careerId: string
  ids: string[]
  answers: Answers
  left: number
}

export type MockKind = 'short' | 'full'
export type MockDrafts = Partial<Record<MockKind, MockDraft>>

export const MAX_HISTORY = 60

// Nas provas de Certo ou Errado conferidas, cada erro anula um acerto
export function hasPenalty(career: Career) {
  return career.format === 'true_false'
}

export function scoreOf(correct: number, wrong: number, penalty: boolean) {
  return penalty ? correct - wrong : correct
}

// Pontos de cada acerto. Só a prova completa tem pesos.
export function weightOf(career: Career, topicId: TopicId, full: boolean) {
  return (full && career.fullExam?.blocks.find((b) => b.items[topicId])?.weight) || 1
}

// Prova completa, na ordem dos blocos e das matérias. Primeiro o que o aluno ainda não viu.
// Quando acaba, matéria de cálculo ganha números novos, e as outras repetem o que foi menos visto.
export function drawFullExam(career: Career, stats: StatsMap): Question[] {
  const all = careerQuestions(career)
  return (career.fullExam?.blocks ?? []).flatMap((block) =>
    Object.entries(block.items).flatMap(([topicId, amount]) => {
      const pool = all.filter((q) => q.topicId === topicId)
      const fresh = pick(pool.filter((q) => !stats[q.id]), stats, amount)
      const calc = drawCalc(career, stats, amount - fresh.length, topicId)
      const seen = pick(pool.filter((q) => stats[q.id]), stats, amount - fresh.length - calc.length)
      return [...fresh, ...calc, ...seen]
    }),
  )
}

export function gradeExam(
  career: Career,
  questions: Question[],
  answers: Answers,
  full: boolean,
  day: string,
): MockResult {
  const penalty = hasPenalty(career)
  const topics = new Map<TopicId, TopicResult>()
  let correct = 0
  let wrong = 0
  questions.forEach((q, i) => {
    const row = topics.get(q.topicId) ?? { topicId: q.topicId, total: 0, correct: 0, wrong: 0 }
    row.total += 1
    if (answers[i] === q.answer) {
      row.correct += 1
      correct += 1
    } else if (answers[i]) {
      row.wrong += 1
      wrong += 1
    }
    topics.set(q.topicId, row)
  })
  const rows = [...topics.values()]
  const points = (list: TopicResult[], value: (r: TopicResult) => number) =>
    list.reduce((n, r) => n + value(r) * weightOf(career, r.topicId, full), 0)
  const net = (r: TopicResult) => scoreOf(r.correct, r.wrong, penalty)
  const blocks = full && career.fullExam ? career.fullExam.blocks : []
  return {
    day,
    careerId: career.id,
    full,
    total: points(rows, (r) => r.total),
    correct,
    wrong,
    score: points(rows, net),
    blocks: blocks.map((b) => {
      const inside = rows.filter((r) => b.items[r.topicId])
      return {
        label: b.label,
        min: b.min ?? 0,
        total: points(inside, (r) => r.total),
        score: points(inside, net),
      }
    }),
    topics: rows,
  }
}

// Acertos no bloco, para o edital que fixa o mínimo sem descontar os erros
export function hitsOf(career: Career, result: MockResult, label: string) {
  const items = career.fullExam?.blocks.find((b) => b.label === label)?.items ?? {}
  return result.topics.filter((t) => items[t.topicId]).reduce((n, t) => n + t.correct, 0)
}

// Motivos de eliminação pelas notas mínimas do edital. Lista vazia: passou em todas.
export function failures(career: Career, result: MockResult) {
  if (!career.fullExam || !result.full) return []
  const { minByHits } = career.fullExam
  const out = result.blocks
    .map((b) => ({ ...b, value: minByHits ? hitsOf(career, result, b.label) : b.score }))
    .filter((b) => b.min > 0 && b.value < b.min)
    .map((b) => `${b.label}: ${minByHits ? `${b.value} acertos` : `nota ${b.value}`}, e o mínimo é ${b.min}`)
  if (!minByHits && result.score < career.fullExam.minTotal) {
    out.push(`Conjunto da prova: nota ${result.score}, e o mínimo é ${career.fullExam.minTotal}`)
  }
  const { noZero } = career.fullExam
  if (noZero) {
    const joint = result.topics.filter((t) => noZero.includes(t.topicId))
    const zeroed = result.topics.filter((t) => !noZero.includes(t.topicId) && t.correct === 0)
    if (joint.length > 0 && joint.every((t) => t.correct === 0)) zeroed.push(joint[0])
    zeroed.forEach((t) => out.push(`${topicById(t.topicId).subject}: nota zero, e o edital elimina quem zera uma disciplina`))
  }
  return out
}
