import { careerModels, careerQuestions, type Career } from '../data/careers'
import { questionById, topicById, type Question, type TopicId } from '../data/questions'

export interface QuestionStat {
  seen: number
  correct: number
}

export type StatsMap = Record<string, QuestionStat>

export interface SubjectResult {
  topicId: TopicId
  assunto: string
  seen: number
  correct: number
  percent: number
}

export const BATTERY_SIZE = 6
export const MOCK_SIZE = 24

// Tudo o que já pode ter resposta: questões do banco e modelos de cálculo, que contam juntos no histórico
function tracked(career: Career) {
  return [...careerQuestions(career), ...careerModels(career).map((m) => ({ ...m, id: `gen-${m.id}` }))]
}

function percent(correct: number, seen: number) {
  return Math.round((correct / seen) * 100)
}

// Desempenho por matéria da trilha. Matéria sem resposta vem com percent nulo.
export function diagnoseTopics(career: Career, stats: StatsMap) {
  const pool = tracked(career)
  return career.topics.map((topicId) => {
    let seen = 0
    let correct = 0
    for (const q of pool) {
      if (q.topicId !== topicId || !stats[q.id]) continue
      seen += stats[q.id].seen
      correct += stats[q.id].correct
    }
    return { topic: topicById(topicId), seen, percent: seen > 0 ? percent(correct, seen) : null }
  })
}

// Desempenho por assunto, do mais fraco ao mais forte. Só entra o que já foi respondido.
export function diagnoseSubjects(career: Career, stats: StatsMap): SubjectResult[] {
  const map = new Map<string, SubjectResult>()
  for (const q of tracked(career)) {
    const stat = stats[q.id]
    if (!stat) continue
    const key = `${q.topicId}|${q.assunto}`
    const row = map.get(key) ?? { topicId: q.topicId, assunto: q.assunto, seen: 0, correct: 0, percent: 0 }
    row.seen += stat.seen
    row.correct += stat.correct
    row.percent = percent(row.correct, row.seen)
    map.set(key, row)
  }
  return [...map.values()].sort((a, b) => a.percent - b.percent || b.seen - a.seen)
}

// Sorteia dando prioridade ao que foi menos visto e, no empate, ao que teve menos acertos
export function pick(pool: Question[], stats: StatsMap, amount: number) {
  return pool
    .map((q) => ({ q, seen: stats[q.id]?.seen ?? 0, correct: stats[q.id]?.correct ?? 0, luck: Math.random() }))
    .sort((a, b) => a.seen - b.seen || a.correct - b.correct || a.luck - b.luck)
    .slice(0, amount)
    .map(({ q }) => q)
}

function shuffle<T>(list: T[]) {
  return list
    .map((item) => ({ item, luck: Math.random() }))
    .sort((a, b) => a.luck - b.luck)
    .map(({ item }) => item)
}

// Questões de cálculo com números novos. Passa por todos os modelos antes de repetir um.
export function drawCalc(career: Career, stats: StatsMap, amount: number, topicId = '', assunto = '') {
  const models = careerModels(career)
    .filter((m) => (!topicId || m.topicId === topicId) && (!assunto || m.assunto === assunto))
    .map((m) => ({ m, seen: stats[`gen-${m.id}`]?.seen ?? 0, luck: Math.random() }))
    .sort((a, b) => a.seen - b.seen || a.luck - b.luck)
  if (models.length === 0) return []
  const kind = career.format === 'true_false' ? 't' : 'm'
  return Array.from({ length: amount }, (_, i) => {
    const seed = 1 + Math.floor(Math.random() * 999_999)
    return questionById(`gen-${models[i % models.length].m.id}-${kind}${seed}`)
  }).flatMap((q) => q ?? [])
}

// Bateria da Trilha: primeiro as questões novas, depois as que o aluno nunca acertou
export function drawTopicBattery(career: Career, topicId: TopicId, stats: StatsMap) {
  const pool = careerQuestions(career).filter((q) => q.topicId === topicId)
  const open = pool.filter((q) => !stats[q.id] || stats[q.id].correct === 0)
  const rest = pool.filter((q) => !open.includes(q))
  const first = pick(open, stats, BATTERY_SIZE)
  return [...first, ...pick(rest, stats, BATTERY_SIZE - first.length)]
}

// Treino de reforço: percorre os assuntos com erro, do mais fraco ao mais forte, até completar a bateria
export function drawReinforcement(career: Career, stats: StatsMap) {
  const all = careerQuestions(career)
  const out: Question[] = []
  for (const s of diagnoseSubjects(career, stats)) {
    if (s.percent === 100 || out.length >= BATTERY_SIZE) break
    const pool = all.filter((q) => q.topicId === s.topicId && q.assunto === s.assunto)
    const room = BATTERY_SIZE - out.length
    // Metade com números novos, quando o assunto é de cálculo
    const fresh = drawCalc(career, stats, Math.ceil(room / 2), s.topicId, s.assunto)
    out.push(...fresh, ...pick(pool, stats, room - fresh.length))
  }
  return out
}

export type TrainingFilter = 'todas' | 'novas' | 'erradas'

export interface TrainingOptions {
  // Uma matéria ou várias, separadas por vírgula
  topicId: string
  assunto: string
  filter: TrainingFilter
}

// Questões do treino montado pelo aluno. Matéria ou assunto vazio não filtra.
export function trainingPool(career: Career, stats: StatsMap, { topicId, assunto, filter }: TrainingOptions) {
  return careerQuestions(career).filter((q) => {
    if (topicId && !topicId.split(',').includes(q.topicId)) return false
    if (assunto && q.assunto !== assunto) return false
    const stat = stats[q.id]
    if (filter === 'novas') return !stat
    if (filter === 'erradas') return !!stat && stat.correct < stat.seen
    return true
  })
}

// Simulado: divide as questões entre as matérias. O que sobra da divisão vai para as primeiras da Trilha.
export function drawMockExam(career: Career) {
  const all = careerQuestions(career)
  const base = Math.floor(MOCK_SIZE / career.topics.length)
  const extra = MOCK_SIZE % career.topics.length
  return shuffle(
    career.topics.flatMap((topicId, i) =>
      shuffle(all.filter((q) => q.topicId === topicId)).slice(0, base + (i < extra ? 1 : 0)),
    ),
  )
}
