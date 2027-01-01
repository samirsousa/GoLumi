import { areaById, careerById, type Career, type CareerId } from '../data/careers'
import { useGameStore } from '../store/useGameStore'
import { useLumiPush } from '../store/useLumiPush'
import { useLumiStore } from '../store/useLumiStore'
import { triggerFeedback } from './useFeedback'

// Veste a Lumi com o visual da área do concurso
export function wearOutfit(career: Career) {
  const { outfit } = areaById(career.areaId)
  const lumi = useLumiStore.getState()
  if (outfit.type === 'epic') lumi.equipEpic(outfit.id)
  else lumi.setAccessory(outfit.key)
}

// Troca o concurso-alvo e veste a Lumi com o uniforme dele. XP, erros e matérias em comum continuam.
export function changeContest(id: CareerId) {
  const career = careerById(id)
  useGameStore.getState().setCareer(id)
  wearOutfit(career)
  triggerFeedback('tap')
  useLumiPush
    .getState()
    .show(`${career.icon} Trilha "${career.label}" ativada! O que você já concluiu nas matérias em comum continua valendo.`)
}
