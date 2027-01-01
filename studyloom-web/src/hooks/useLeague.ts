import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MIN_LEAGUE_SIZE, PROMOTION_SLOTS, WEEK_GOAL_DAYS } from '../data/league'
import { socialApi, type LeagueMember } from '../services/social'
import { useGameStore } from '../store/useGameStore'

export interface LeagueEntry extends LeagueMember {
  isMe: boolean
}

export function rankMedal(rank: number) {
  return ['🥇', '🥈', '🥉'][rank - 1] ?? String(rank)
}

// Ranking da semana. `open` só fica verdadeiro com participantes reais suficientes.
export function useLeague() {
  const userName = useGameStore((s) => s.userName)
  const weekXp = useGameStore((s) => s.weekXp)
  const streak = useGameStore((s) => s.streak)
  const isPro = useGameStore((s) => s.isPro)
  const weekGoal = useGameStore((s) => s.dailyXpGoal) * WEEK_GOAL_DAYS
  const { data: members, isError } = useQuery({ queryKey: ['league'], queryFn: socialApi.listLeague })

  return useMemo(() => {
    const me: LeagueEntry = { id: 'me', name: userName, avatar: '⚡', weekXp, streak, isPro, isMe: true }
    const others = (members ?? []).map((m) => ({ ...m, isMe: false }))
    const entries = [...others, me].sort((a, b) => b.weekXp - a.weekXp)
    const myRank = entries.findIndex((e) => e.isMe) + 1
    const open = entries.length >= MIN_LEAGUE_SIZE
    const xpToPromotion =
      !open || myRank <= PROMOTION_SLOTS ? 0 : entries[PROMOTION_SLOTS - 1].weekXp - weekXp + 1

    return { entries, myRank, open, xpToPromotion, weekXp, weekGoal, isError }
  }, [members, isError, userName, weekXp, streak, isPro, weekGoal])
}
