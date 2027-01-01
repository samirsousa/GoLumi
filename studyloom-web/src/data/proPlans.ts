export type ProPlanId = 'annual' | 'monthly'

export interface ProPlan {
  id: ProPlanId
  label: string
  // Preço equivalente por mês, em reais
  monthlyPrice: number
  billingNote: string
  ctaLabel: string
}

export const proPlans: ProPlan[] = [
  {
    id: 'annual',
    label: 'Plano anual',
    monthlyPrice: 29.9,
    billingNote: 'Cobrado uma vez por ano',
    ctaLabel: 'Assinar plano anual',
  },
  {
    id: 'monthly',
    label: 'Plano mensal',
    monthlyPrice: 59.9,
    billingNote: 'Cancele quando quiser, sem multa',
    ctaLabel: 'Assinar plano mensal',
  },
]

export function formatBrl(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

// Economia do anual frente a 12 meses do mensal, calculada a partir dos preços
export function annualSavings() {
  const annual = proPlans.find((p) => p.id === 'annual')!
  const monthly = proPlans.find((p) => p.id === 'monthly')!
  return Math.round((monthly.monthlyPrice - annual.monthlyPrice) * 12)
}

export interface ProDiff {
  label: string
  free: string
  pro: string
}

// Só o que já funciona no app
export const proDiffs: ProDiff[] = [
  { label: 'Correção de provas oficiais', free: '1 no total', pro: 'Ilimitadas' },
  { label: 'Simulado completo', free: '1 no total', pro: 'Ilimitados' },
  { label: 'Evolução da sua nota', free: 'Só o último', pro: 'Histórico' },
  { label: 'Diagnóstico', free: 'Por matéria', pro: 'Por assunto' },
  { label: 'Treino dos pontos fracos', free: 'Não', pro: 'Ilimitado' },
  { label: 'Montar treino por assunto', free: 'Não', pro: 'Até 30 questões' },
  { label: 'Resumo de véspera', free: 'O que já viu', pro: 'Trilha inteira' },
  { label: 'Simulado rápido', free: '1 por dia', pro: 'Ilimitados' },
]

// Recursos planejados. Não fazem parte da assinatura enquanto não existirem.
export const proUpcoming = ['Leis distritais dos impostos do DF', 'Imposto e contabilidade avançados para a Receita Federal']
