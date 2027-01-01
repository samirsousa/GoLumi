// De onde vem o progresso de cada conquista
export type AchievementProgress =
  | { type: 'streak'; goal: number }
  // Recorde de acertos seguidos em Direito (useGameStore.bestLawStreak)
  | { type: 'lawStreak'; goal: number }

export interface Achievement {
  id: string
  medal: string
  title: string
  desc: string
  progress: AchievementProgress
}

export const achievements: Achievement[] = [
  {
    id: 'lei-seca',
    medal: '⚖️',
    title: 'Mestre da Lei Seca',
    desc: 'Acerte 50 questões seguidas de Direito.',
    progress: { type: 'lawStreak', goal: 50 },
  },
  {
    id: '100-dias',
    medal: '🔥',
    title: '100 Dias de Edital',
    desc: 'Resolva baterias diárias com a Lumi 3D até a data da sua prova.',
    progress: { type: 'streak', goal: 100 },
  },
]
