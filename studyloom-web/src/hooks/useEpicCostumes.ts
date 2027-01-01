import { useNavigate } from 'react-router-dom'
import type { EpicCostume } from '../data/wardrobe'
import { areaById, careerById } from '../data/careers'
import { triggerFeedback } from './useFeedback'
import { useGameStore } from '../store/useGameStore'
import { useLumiStore } from '../store/useLumiStore'
import { useLumiPush } from '../store/useLumiPush'

// Regras de desbloqueio das fantasias épicas, compartilhadas entre Loja e Perfil
export function useEpicCostumes() {
  const navigate = useNavigate()
  const totalXp = useGameStore((s) => s.totalXp)
  const career = careerById(useGameStore((s) => s.careerId))
  const spendXp = useGameStore((s) => s.spendXp)
  const { activeEpicId, ownedEpics, equipEpic, markEpicOwned } = useLumiStore()
  const showPush = useLumiPush((s) => s.show)

  function isEquipped(costume: EpicCostume) {
    return activeEpicId === costume.id
  }

  function equip(costume: EpicCostume) {
    if (isEquipped(costume)) return

    const { unlock } = costume
    if (unlock.type === 'xp' && !ownedEpics.includes(costume.id)) {
      if (!spendXp(unlock.cost)) {
        showPush(`Faltam ${unlock.cost - totalXp} XP para esta fantasia. Resolva mais uma bateria.`)
        return
      }
      markEpicOwned(costume.id)
    } else if (unlock.type === 'contest' && unlock.areaId !== career.areaId) {
      showPush(`Este uniforme é da área ${areaById(unlock.areaId).title}. Escolha um concurso dela no Perfil para usar.`)
      navigate('/perfil')
      return
    }

    equipEpic(costume.id)
    triggerFeedback('reward')
    showPush(`${costume.cardTitle}: a Lumi já está vestida.`)
  }

  function buttonLabel(costume: EpicCostume) {
    if (isEquipped(costume)) return 'Em uso'
    if (costume.unlock.type === 'xp' && !ownedEpics.includes(costume.id)) {
      return `Comprar por ${costume.unlock.cost} XP`
    }
    return 'Usar'
  }

  return { isEquipped, equip, buttonLabel }
}
