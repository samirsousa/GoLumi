import type { Career } from './careers'
import type { MockResult } from '../utils/exam'

// Aproveitamento mínimo para concluir uma matéria da Trilha
export const PASS_PERCENT = 60

// Prova completa: a primeira é grátis, e o Pro faz quantas quiser. Não depende da Trilha concluída.
export function canStartFull(career: Career, s: { isPro: boolean; mockHistory: MockResult[] }) {
  return !!career.fullExam && (s.isPro || !s.mockHistory.some((h) => h.full))
}

// A última fala usa o XP real da semana
export function lumiTrailSpeeches(weekXp: number, weekGoal: number) {
  return [
    'Respondeu na primeira metade do tempo e acertou? Vale o dobro de XP.',
    'Errou? A questão volta no Caderno de erros na data certa.',
    'Na dúvida, leia o enunciado de novo antes de marcar.',
    weekXp >= weekGoal ? 'Você já bateu a meta da semana.' : `Faltam ${weekGoal - weekXp} XP para a meta da semana.`,
  ]
}
