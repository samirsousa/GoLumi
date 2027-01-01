// De onde vem o progresso de cada conquista
export type AchievementProgress =
  | { type: 'streak'; goal: number }
  // Recorde de acertos seguidos em Direito (useGameStore.bestLawStreak)
  | { type: 'lawStreak'; goal: number }

export interface Achievement {
  id: string
  title: string
  desc: string
  progress: AchievementProgress
}

export const achievements: Achievement[] = [
  {
    id: 'lei-seca',
    title: 'Mestre da Lei Seca',
    desc: 'Acerte 50 questões seguidas de Direito.',
    progress: { type: 'lawStreak', goal: 50 },
  },
  {
    id: '100-dias',
    title: '100 Dias de Edital',
    desc: 'Complete uma bateria por dia, 100 dias seguidos.',
    progress: { type: 'streak', goal: 100 },
  },
]
