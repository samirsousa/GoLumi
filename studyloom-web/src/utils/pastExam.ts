import type { PastExam } from '../data/pastExams'
import type { TopicId } from '../data/questions'

// Cartão-resposta corrigido. Guarda só as marcações: a nota é recalculada pelo gabarito.
export interface PastResult {
  examId: string
  day: string
  // Uma letra por item, com hífen no que ficou em branco
  answers: string
  seconds: number
}

export interface PastDraft {
  answers: string
  seconds: number
}

export interface PastRow {
  topicId: TopicId | 'outras'
  total: number
  correct: number
  wrong: number
  blank: number
  annulled: number
  score: number
}

// Prova só com C e E: cada erro anula um acerto
export function isTrueFalse(exam: PastExam) {
  return /^[CEX]+$/.test(exam.key)
}

export function topicOf(exam: PastExam, item: number) {
  return exam.topics.find(([last]) => item <= last)![1]
}

export function gradePast(exam: PastExam, answers: string) {
  const penalty = isTrueFalse(exam)
  const rows = new Map<string, PastRow>()
  const blocks = exam.blocks.map((b) => ({ ...b, score: 0, hits: 0, valid: 0 }))
  let end = 0
  const limits = blocks.map((b) => (end += b.items))

  for (let i = 0; i < exam.key.length; i++) {
    const topicId = topicOf(exam, i + 1)
    const row = rows.get(topicId) ?? { topicId, total: 0, correct: 0, wrong: 0, blank: 0, annulled: 0, score: 0 }
    const block = blocks[limits.findIndex((limit) => i < limit)]
    const mark = answers[i] ?? '-'
    let points = 0
    if (exam.key[i] === 'X') {
      // Pelo edital, o ponto do item anulado vai para todos. Na exceção, ele sai da conta.
      row.annulled += 1
      if (!exam.minByHits) points = 1
    } else if (mark === '-') row.blank += 1
    else if (mark === exam.key[i]) {
      row.correct += 1
      block.hits += 1
      points = 1
    } else {
      row.wrong += 1
      if (penalty) points = -1
    }
    if (exam.key[i] !== 'X' || !exam.minByHits) {
      row.total += 1
      block.valid += 1
    }
    row.score += points
    block.score += points
    rows.set(topicId, row)
  }

  const list = [...rows.values()]
  const add = (value: (r: PastRow) => number) => list.reduce((n, r) => n + value(r), 0)
  const score = add((r) => r.score)
  const failures = blocks
    .map((b) => ({ ...b, value: exam.minByHits ? b.hits : b.score }))
    .filter((b) => b.min > 0 && b.value < b.min)
    .map((b) => `${b.label}: ${b.value} ${exam.minByHits ? 'acertos' : 'pontos'}, e o mínimo é ${b.min}`)
  if (exam.minTotal > 0 && score < exam.minTotal) {
    failures.push(`Conjunto da prova: ${score} pontos, e o mínimo é ${exam.minTotal}`)
  }
  return {
    penalty,
    rows: list,
    blocks,
    failures,
    score,
    total: add((r) => r.total),
    correct: add((r) => r.correct),
    wrong: add((r) => r.wrong),
    blank: add((r) => r.blank),
    annulled: add((r) => r.annulled),
    hasMin: exam.minTotal > 0 || exam.blocks.some((b) => b.min > 0),
  }
}

// Matérias com mais pontos perdidos, da maior perda para a menor
export function losses(rows: PastRow[]) {
  return rows
    .map((r) => ({ ...r, lost: r.total - r.score }))
    .filter((r) => r.lost > 0)
    .sort((a, b) => b.lost - a.lost)
}

// A primeira correção é grátis, e o Pro corrige quantas quiser
export function canStartPast(
  examId: string,
  s: { isPro: boolean; pastResults: PastResult[]; pastDrafts: Record<string, PastDraft> },
) {
  if (s.isPro) return true
  if (s.pastResults.length > 0) return false
  const open = Object.keys(s.pastDrafts)
  return open.length === 0 || open.includes(examId)
}

export function clock(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
  return `${h}:${m}:${String(seconds % 60).padStart(2, '0')}`
}

export function appliedIn(day: string) {
  return day.split('-').reverse().join('/')
}
