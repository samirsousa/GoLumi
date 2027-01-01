import { questionById, topics } from '../data/questions'
import { epicCostumes } from '../data/wardrobe'
import { localDay } from '../utils/day'
import { initialGameData, useGameStore, type GameData } from './useGameStore'
import { useLumiStore } from './useLumiStore'

// Cópia do progresso em arquivo, para trocar de aparelho enquanto não existe login
const FORMAT = 'studyloom-backup'
export const MAX_BACKUP_BYTES = 2_000_000

// O arquivo não carrega a assinatura. Tema e som são preferências do aparelho.
const SKIP = ['landingSeen', 'isPro', 'proPlan', 'theme', 'soundEnabled']

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v)
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const isDay = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)
const isCount = (v: unknown) => isNum(v) && Number.isInteger(v) && v >= 0
const mapOf = (v: unknown, ok: (item: unknown, key: string) => boolean) =>
  isObj(v) && Object.entries(v).every(([k, item]) => ok(item, k))
const listOf = (v: unknown, ok: (item: unknown) => boolean) => Array.isArray(v) && v.every(ok)

const isAnswers = (v: unknown) => listOf(v, (a) => a === null || (typeof a === 'string' && /^[A-E]$/.test(a)))

// Cartão-resposta: uma letra por item, com hífen no que ficou em branco
const isSheet = (v: unknown) => typeof v === 'string' && /^[A-E-]{1,200}$/.test(v)

// Formato de cada campo que não é um valor simples
const CHECKS: Record<string, (v: unknown) => boolean> = {
  userName: (v) => typeof v === 'string' && v.length > 0 && v.length <= 24,
  lastStudyDay: (v) => v === null || isDay(v),
  lastActiveDay: (v) => v === null || isDay(v),
  lastMockDay: (v) => v === null || isDay(v),
  weekStart: (v) => v === null || isDay(v),
  dailyXpGoal: (v) => isCount(v) && v !== 0,
  xpQuestionIds: (v) => listOf(v, (id) => typeof id === 'string'),
  reviews: (v) => mapOf(v, (r, id) => !!questionById(id) && isObj(r) && isCount(r.step) && isDay(r.due)),
  questionStats: (v) =>
    mapOf(v, (s) => isObj(s) && isCount(s.seen) && isCount(s.correct) && Number(s.correct) <= Number(s.seen)),
  reports: (v) =>
    listOf(v, (r) => isObj(r) && [r.questionId, r.reason, r.note].every((t) => typeof t === 'string') && isDay(r.day)),
  mockHistory: (v) =>
    listOf(
      v,
      (r) =>
        isObj(r) &&
        isDay(r.day) &&
        typeof r.careerId === 'string' &&
        typeof r.full === 'boolean' &&
        isCount(r.total) &&
        r.total !== 0 &&
        isCount(r.correct) &&
        isCount(r.wrong) &&
        isNum(r.score) &&
        listOf(
          r.blocks,
          (b) => isObj(b) && typeof b.label === 'string' && isCount(b.min) && isCount(b.total) && isNum(b.score),
        ) &&
        listOf(
          r.topics,
          (t) =>
            isObj(t) && topics.some((x) => x.id === t.topicId) && isCount(t.total) && isCount(t.correct) && isCount(t.wrong),
        ),
    ),
  pastResults: (v) =>
    listOf(
      v,
      (r) => isObj(r) && typeof r.examId === 'string' && isDay(r.day) && isSheet(r.answers) && isCount(r.seconds),
    ),
  pastDrafts: (v) => mapOf(v, (d) => isObj(d) && isSheet(d.answers) && isCount(d.seconds)),
  mockDrafts: (v) =>
    mapOf(
      v,
      (d, kind) =>
        ['short', 'full'].includes(kind) &&
        isObj(d) &&
        typeof d.careerId === 'string' &&
        listOf(d.ids, (id) => typeof id === 'string' && !!questionById(id)) &&
        isAnswers(d.answers) &&
        (d.ids as unknown[]).length === (d.answers as unknown[]).length &&
        isCount(d.left) &&
        d.left !== 0,
    ),
}

export function exportBackup() {
  const game = Object.fromEntries(
    Object.keys(initialGameData)
      .filter((key) => !SKIP.includes(key))
      .map((key) => [key, useGameStore.getState()[key as keyof GameData]]),
  )
  return JSON.stringify({ format: FORMAT, version: 1, day: localDay(), game, ownedEpics: useLumiStore.getState().ownedEpics })
}

// Valida tudo antes de gravar. Devolve falso, sem mudar nada, se o arquivo não servir.
export function importBackup(text: string) {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return false
  }
  if (!isObj(data) || data.format !== FORMAT || data.version !== 1 || !isObj(data.game)) return false

  const next: Obj = {}
  for (const [key, initial] of Object.entries(initialGameData)) {
    if (SKIP.includes(key)) continue
    const value = data.game[key]
    // Campo criado depois do backup: vale o valor de usuário novo
    if (value === undefined) {
      next[key] = initial
      continue
    }
    const valid = CHECKS[key]?.(value) ?? (typeof initial === 'number' ? isCount(value) : typeof value === typeof initial)
    if (!valid) return false
    next[key] = value
  }
  useGameStore.setState(next as Partial<GameData>)
  const owned = data.ownedEpics
  if (Array.isArray(owned)) {
    useLumiStore.setState({ ownedEpics: epicCostumes.map((c) => c.id).filter((id) => owned.includes(id)) })
  }
  useGameStore.getState().syncDay()
  return true
}
