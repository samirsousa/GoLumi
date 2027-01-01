import type { ProPlanId } from '../data/proPlans'
import { useGameStore } from '../store/useGameStore'
import { useLumiPush } from '../store/useLumiPush'
import { triggerFeedback } from './useFeedback'

// Assinatura e cancelamento do Pro, com os avisos da Lumi
export function useProSubscription() {
  const isPro = useGameStore((s) => s.isPro)
  const proPlan = useGameStore((s) => s.proPlan)
  const activatePro = useGameStore((s) => s.activatePro)
  const cancelPro = useGameStore((s) => s.cancelPro)
  const showPush = useLumiPush((s) => s.show)

  // TODO backend: abrir o pagamento (Pix ou cartão) e ativar só após a confirmação
  function subscribe(plan: ProPlanId) {
    activatePro(plan)
    triggerFeedback('proActivated')
    showPush('💎 Bem-vindo ao Studyloom Pro! Comece por Rumo à Prova: simulados, evolução e treino montado estão lá.')
  }

  function cancel() {
    cancelPro()
    showPush('Assinatura Pro cancelada. Os limites do plano grátis voltam a valer. Seu histórico continua salvo.')
  }

  return { isPro, proPlan, subscribe, cancel }
}
