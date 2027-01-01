import { create } from 'zustand'
import { banks } from './bank/index'
import type { Career } from './careers'
import { setGenerator, setQuestions, type Question } from './questions'

// Posição 0: questões iniciais, de todas as matérias. As demais seguem a ordem de banks.
const parts: (Question[] | undefined)[] = []
let pending: Promise<void>[] = []

interface BankState {
  // Concursos com todas as matérias na memória
  ready: string[]
  all: boolean
  failed: boolean
}

export const useBank = create<BankState>(() => ({ ready: [], all: false, failed: false }))

function load(index: number) {
  pending[index] ??= (index === 0 ? import('./bank/base.ts').then((m) => m.base) : banks[index - 1].load()).then(
    (list) => {
      parts[index] = list
    },
  )
  return pending[index]
}

async function loadParts(indexes: number[]) {
  await Promise.all([
    ...indexes.map(load),
    import('./generated.ts').then((m) => setGenerator(m.buildGenerated, m.models)),
  ])
  setQuestions(parts.flatMap((p) => p ?? []))
}

function needed(career: Career) {
  return [
    0,
    ...banks.flatMap((b, i) =>
      career.topics.includes(b.topicId) && (!career.format || b.format === career.format) ? [i + 1] : [],
    ),
  ]
}

// Matérias do concurso primeiro. As outras vêm em segundo plano, para revisões e cópia de segurança.
export async function loadCareer(career: Career) {
  try {
    if (!useBank.getState().ready.includes(career.id)) {
      await loadParts(needed(career))
      useBank.setState((s) => ({ ready: [...s.ready, career.id], failed: false }))
    }
    await loadAll()
  } catch {
    // Sem internet e sem o arquivo guardado. Uma nova tentativa recomeça do zero.
    pending = []
    useBank.setState({ failed: true })
  }
}

export async function loadAll() {
  if (useBank.getState().all) return
  await loadParts([0, ...banks.keys()].map((_, i) => i))
  useBank.setState({ all: true, failed: false })
}
