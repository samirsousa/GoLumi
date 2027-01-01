import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MAX_STREAK_FREEZES, STREAK_FREEZE_COST } from '../data/wardrobe'
import type { ProPlanId } from '../data/proPlans'
import { DEFAULT_CAREER_ID, type CareerId } from '../data/careers'
import { DEFAULT_DAILY_XP_GOAL } from '../data/dailyGoals'
import type { StatsMap } from '../utils/diagnosis'
import { MAX_HISTORY, type MockDraft, type MockDrafts, type MockKind, type MockResult } from '../utils/exam'
import { nextReviews, type ReviewMap } from '../utils/review'
import { statKey, topicById, type Question } from '../data/questions'
import type { PastDraft, PastResult } from '../utils/pastExam'
import type { QuestionReport } from '../data/reports'
import { daysBetween, localDay, weekStartOf, yesterday } from '../utils/day'
import { persistOptions } from './persistence'

export type Theme = 'dark' | 'light'

export interface GameData {
  userName: string
  // Carreira-alvo escolhida no onboarding. Rótulo e módulo vêm de src/data/careers.ts.
  careerId: CareerId
  onboardingCompleted: boolean
  // A apresentação aparece uma vez para cada pessoa, inclusive para quem já usava o app
  landingSeen: boolean
  streak: number
  lastStudyDay: string | null
  // Último dia em que o app foi aberto, para as renovações diárias (meta e baú)
  lastActiveDay: string | null
  totalXp: number
  // XP ganho desde weekStart (segunda-feira). Compras não descontam. É a pontuação da liga.
  weekXp: number
  weekStart: string | null
  dailyXp: number
  dailyXpGoal: number
  isPro: boolean
  proPlan: ProPlanId | null
  theme: Theme
  // Um único controle para sons e vibração
  soundEnabled: boolean
  // Baú do dia já resgatado. Renova na virada do dia.
  chestOpened: boolean
  streakFreezes: number
  // Histórico de respostas para a taxa de acerto do Perfil
  answeredTotal: number
  correctTotal: number
  // Questões que já deram XP hoje. Repetir a mesma questão no dia não soma de novo.
  xpQuestionIds: string[]
  // Caderno de Erros: questões erradas e a data da próxima revisão
  reviews: ReviewMap
  // Histórico por questão, base do diagnóstico e do sorteio das baterias
  questionStats: StatsMap
  // Dia do último simulado concluído. Sem o Pro, é um por dia.
  lastMockDay: string | null
  // Simulados entregues, do mais antigo ao mais novo
  mockHistory: MockResult[]
  // Simulados em andamento
  mockDrafts: MockDrafts
  // Provas oficiais corrigidas e em andamento
  pastResults: PastResult[]
  pastDrafts: Record<string, PastDraft>
  // Sequência atual e recorde de acertos seguidos em Direito
  lawStreak: number
  bestLawStreak: number
  // Avisos de erro em questões, guardados até existir servidor
  reports: QuestionReport[]
}

interface GameActions {
  toggleTheme: () => void
  toggleSound: () => void
  claimChest: () => boolean
  spendXp: (amount: number) => boolean
  // Registra a resposta e devolve o XP ganho
  recordAnswer: (question: Question, correct: boolean, xp: number) => number
  // Toda bateria conta para a ofensiva. O progresso da Trilha vem de questionStats.
  completeBattery: (result?: { mock?: boolean }) => void
  saveMockDraft: (kind: MockKind, draft: MockDraft | null) => void
  addMockResult: (result: MockResult) => void
  savePastDraft: (examId: string, draft: PastDraft | null) => void
  addPastResult: (result: PastResult) => void
  reportQuestion: (questionId: string, reason: string, note: string) => void
  clearReports: () => void
  buyStreakFreeze: () => boolean
  activatePro: (plan: ProPlanId) => void
  cancelPro: () => void
  completeOnboarding: (data: { userName: string; careerId: CareerId; dailyXpGoal: number }) => void
  setCareer: (id: CareerId) => void
  skipOnboarding: () => void
  markLandingSeen: () => void
  // Renovações da virada do dia. Retorna true quando um congelamento salvou a ofensiva.
  syncDay: () => boolean
  resetProgress: () => void
}

type GameState = GameData & GameActions

// Usuário novo começa do zero. Na Fase 1 isso passa a vir do backend.
export const initialGameData: GameData = {
  userName: 'Concurseiro',
  careerId: DEFAULT_CAREER_ID,
  onboardingCompleted: false,
  landingSeen: false,
  streak: 0,
  lastStudyDay: null,
  lastActiveDay: null,
  totalXp: 0,
  weekXp: 0,
  weekStart: null,
  dailyXp: 0,
  dailyXpGoal: DEFAULT_DAILY_XP_GOAL,
  isPro: false,
  proPlan: null,
  theme: 'dark',
  soundEnabled: true,
  chestOpened: false,
  streakFreezes: 0,
  answeredTotal: 0,
  correctTotal: 0,
  xpQuestionIds: [],
  reviews: {},
  questionStats: {},
  lastMockDay: null,
  mockHistory: [],
  mockDrafts: {},
  pastResults: [],
  pastDrafts: {},
  lawStreak: 0,
  bestLawStreak: 0,
  reports: [],
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialGameData,

      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

      claimChest: () => {
        if (get().chestOpened) return false
        set((s) => ({
          chestOpened: true,
          totalXp: s.totalXp + 50,
          weekXp: s.weekXp + 50,
          dailyXp: Math.min(s.dailyXpGoal, s.dailyXp + 15),
        }))
        return true
      },

      // Compras com XP. Reduz o total, mas não o XP da semana.
      spendXp: (amount) => {
        if (get().totalXp < amount) return false
        set((s) => ({ totalXp: s.totalXp - amount }))
        return true
      },

      recordAnswer: (question, correct, xp) => {
        const s = get()
        const key = statKey(question.id)
        const gained = correct && !s.xpQuestionIds.includes(key) ? xp : 0
        const stat = s.questionStats[key] ?? { seen: 0, correct: 0 }
        const isLaw = topicById(question.topicId).isLaw
        const lawStreak = isLaw ? (correct ? s.lawStreak + 1 : 0) : s.lawStreak
        set({
          answeredTotal: s.answeredTotal + 1,
          correctTotal: s.correctTotal + (correct ? 1 : 0),
          totalXp: s.totalXp + gained,
          weekXp: s.weekXp + gained,
          dailyXp: Math.min(s.dailyXpGoal, s.dailyXp + gained),
          xpQuestionIds: gained > 0 ? [...s.xpQuestionIds, key] : s.xpQuestionIds,
          questionStats: {
            ...s.questionStats,
            [key]: { seen: stat.seen + 1, correct: stat.correct + (correct ? 1 : 0) },
          },
          reviews: nextReviews(s.reviews, question.id, correct, localDay()),
          lawStreak,
          bestLawStreak: Math.max(s.bestLawStreak, lawStreak),
        })
        return gained
      },

      // A ofensiva sobe no máximo uma vez por dia
      completeBattery: (result) =>
        set((s) => {
          const today = localDay()
          const patch: Partial<GameData> = {}
          if (result?.mock) patch.lastMockDay = today
          if (s.lastStudyDay !== today) Object.assign(patch, { streak: s.streak + 1, lastStudyDay: today })
          return patch
        }),

      saveMockDraft: (kind, draft) =>
        set((s) => ({ mockDrafts: { ...s.mockDrafts, [kind]: draft ?? undefined } })),
      addMockResult: (result) => set((s) => ({ mockHistory: [...s.mockHistory, result].slice(-MAX_HISTORY) })),

      savePastDraft: (examId, draft) =>
        set((s) => {
          const pastDrafts = { ...s.pastDrafts }
          if (draft) pastDrafts[examId] = draft
          else delete pastDrafts[examId]
          return { pastDrafts }
        }),
      addPastResult: (result) => set((s) => ({ pastResults: [...s.pastResults, result].slice(-MAX_HISTORY) })),

      // O congelamento é consumido em syncDay, quando falta exatamente um dia de estudo
      buyStreakFreeze: () => {
        const { streakFreezes, spendXp } = get()
        if (streakFreezes >= MAX_STREAK_FREEZES) return false
        if (!spendXp(STREAK_FREEZE_COST)) return false
        set((s) => ({ streakFreezes: s.streakFreezes + 1 }))
        return true
      },

      // Assinatura simulada. TODO backend: ativar só após a confirmação do pagamento.
      activatePro: (plan) => set({ isPro: true, proPlan: plan }),
      cancelPro: () => set({ isPro: false, proPlan: null }),

      // Rever a abertura e concluir de novo só troca nome, carreira e meta. XP e ofensiva ficam.
      completeOnboarding: ({ userName, careerId, dailyXpGoal }) =>
        set((s) => ({
          userName,
          careerId,
          dailyXpGoal,
          dailyXp: Math.min(s.dailyXp, dailyXpGoal),
          onboardingCompleted: true,
        })),
      setCareer: (id) => set({ careerId: id }),
      reportQuestion: (questionId, reason, note) =>
        set((s) => ({ reports: [...s.reports, { questionId, reason, note, day: localDay() }] })),
      clearReports: () => set({ reports: [] }),
      skipOnboarding: () => set({ onboardingCompleted: true }),
      markLandingSeen: () => set({ landingSeen: true }),

      syncDay: () => {
        const s = get()
        const today = localDay()
        const patch: Partial<GameData> = {}
        let freezeUsed = false

        // Novo dia: meta diária zera e baú renova
        if (s.lastActiveDay !== today) {
          Object.assign(patch, { lastActiveDay: today, dailyXp: 0, chestOpened: false, xpQuestionIds: [] })
        }

        const weekStart = weekStartOf(today)
        if (s.weekStart !== weekStart) Object.assign(patch, { weekStart, weekXp: 0 })

        // Ofensiva: hoje ou ontem mantém; faltou um dia, o congelamento salva; mais que isso, zera
        if (s.lastStudyDay && s.streak > 0) {
          const gap = daysBetween(s.lastStudyDay, today)
          if (gap === 2 && s.streakFreezes > 0) {
            Object.assign(patch, { streakFreezes: s.streakFreezes - 1, lastStudyDay: yesterday() })
            freezeUsed = true
          } else if (gap >= 2) {
            patch.streak = 0
          }
        }

        if (Object.keys(patch).length > 0) set(patch)
        return freezeUsed
      },

      // Volta ao estado de usuário novo, inclusive o onboarding. Tema e som são preferências e ficam.
      resetProgress: () =>
        set((s) => ({
          ...initialGameData,
          theme: s.theme,
          soundEnabled: s.soundEnabled,
          lastActiveDay: localDay(),
        })),
    }),
    persistOptions<GameState>('game'),
  ),
)