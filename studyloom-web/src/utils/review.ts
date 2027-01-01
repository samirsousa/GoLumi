import { statKey } from '../data/questions'
import { addDays } from './day'

// Revisão espaçada do Caderno de Erros
export interface ReviewItem {
  // Quantas revisões seguidas foram acertadas
  step: number
  // Dia da próxima revisão (AAAA-MM-DD)
  due: string
}

// Dias até a próxima revisão depois de cada acerto. Acertar depois da última encerra o ciclo.
const INTERVALS = [1, 3, 7]

export type ReviewMap = Record<string, ReviewItem>

export function nextReviews(reviews: ReviewMap, id: string, correct: boolean, today: string): ReviewMap {
  if (!correct) {
    // Do mesmo modelo de cálculo, só a última versão errada fica no caderno
    const key = statKey(id)
    const kept = key === id ? reviews : Object.fromEntries(Object.entries(reviews).filter(([k]) => statKey(k) !== key))
    return { ...kept, [id]: { step: 0, due: today } }
  }

  const item = reviews[id]
  // Acertar antes da data não adianta a revisão: o intervalo é o que fixa o conteúdo
  if (!item || item.due > today) return reviews

  if (item.step >= INTERVALS.length) {
    const rest = { ...reviews }
    delete rest[id]
    return rest
  }
  return { ...reviews, [id]: { step: item.step + 1, due: addDays(today, INTERVALS[item.step]) } }
}

export function dueIds(reviews: ReviewMap, today: string) {
  return Object.keys(reviews).filter((id) => reviews[id].due <= today)
}
