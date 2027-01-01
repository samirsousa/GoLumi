import type { Career } from '../data/careers'
import { hasPenalty } from './exam'

// Conta de exemplo com as regras do edital, sem questões. O que não é acerto conta como erro.
export function demoScore(career: Career, hits: number[]) {
  const exam = career.fullExam!
  const penalty = hasPenalty(career)
  const blocks = exam.blocks.map((b, i) => {
    const items = Object.values(b.items).reduce((a, n) => a + n, 0)
    const weight = b.weight ?? 1
    const points = (penalty ? hits[i] * 2 - items : hits[i]) * weight
    // Há edital que fixa o mínimo em acertos, sem descontar os erros
    return { label: b.label, items, hits: hits[i], points, value: exam.minByHits ? hits[i] : points, total: items * weight, min: b.min }
  })
  const sum = (f: (b: (typeof blocks)[number]) => number) => blocks.reduce((n, b) => n + f(b), 0)
  const score = sum((b) => b.points)
  const minTotal = exam.minByHits ? undefined : exam.minTotal
  const reasons = blocks.filter((b) => b.min && b.value < b.min).map((b) => b.label)
  if (minTotal && score < minTotal) reasons.push('Conjunto da prova')
  return { blocks, score, minTotal, reasons, total: sum((b) => b.total), items: sum((b) => b.items), hits: sum((b) => b.hits) }
}

// Ponto de partida: vai bem nos outros blocos e fica logo abaixo do mínimo no último
export function demoHits(career: Career) {
  const sizes = career.fullExam!.blocks.map((b) => Object.values(b.items).reduce((a, n) => a + n, 0))
  const last = sizes.length - 1
  const hits = sizes.map((n) => Math.round(n * 0.86))
  while (hits[last] > 0 && demoScore(career, hits).reasons.length === 0) hits[last] -= 1
  return hits
}
