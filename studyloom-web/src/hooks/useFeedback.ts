import { useGameStore } from '../store/useGameStore'
import { useParticles, type ParticleMode } from '../store/useParticles'
import { playSound, type SoundType } from './useSound'

export type FeedbackEvent =
  | 'tap'
  | 'correct'
  | 'bonus'
  | 'wrong'
  | 'batteryComplete'
  | 'topicComplete'
  | 'reward'
  | 'proActivated'
  | 'freeze'
  | 'highFive'
  | 'onboardingDone'

interface Recipe {
  sound?: SoundType
  // Partículas com atraso opcional em ms, para encadear confete e bolinhas
  particles?: [ParticleMode, number?][]
  vibrate?: number | number[]
}

const SHORT = 30
const DOUBLE = [60, 40, 60]

// Mapa de efeitos aprovado na Etapa 5. Navegação e banner da Lumi ficam sem efeito.
const recipes: Record<FeedbackEvent, Recipe> = {
  tap: { sound: 'pop' },
  correct: { sound: 'correct', vibrate: SHORT },
  // Sem partículas no meio da questão, para não atrapalhar a leitura do comentário (Etapa 20)
  bonus: { sound: 'correct', vibrate: SHORT },
  wrong: { sound: 'wrong', vibrate: DOUBLE },
  batteryComplete: { sound: 'fanfare', particles: [['bubbles', 350]], vibrate: SHORT },
  // Matéria inteira concluída: as bolinhas se preenchem em sequência e o confete vem no fim
  topicComplete: { sound: 'fanfare', particles: [['bubbles', 300], ['confetti', 900], ['confetti', 1400]], vibrate: DOUBLE },
  reward: { sound: 'fanfare', particles: [['confetti']], vibrate: SHORT },
  proActivated: { sound: 'fanfare', particles: [['confetti'], ['bubbles', 250]], vibrate: SHORT },
  freeze: { sound: 'correct', particles: [['confetti']] },
  highFive: { sound: 'correct', particles: [['bubbles']], vibrate: SHORT },
  onboardingDone: { sound: 'fanfare', particles: [['bubbles'], ['confetti', 300]] },
}

export function triggerFeedback(event: FeedbackEvent) {
  const recipe = recipes[event]
  const { soundEnabled } = useGameStore.getState()
  const { spawn } = useParticles.getState()

  if (soundEnabled && recipe.sound) playSound(recipe.sound)
  // Vibração só no Android: o Safari do iPhone não tem navigator.vibrate
  if (soundEnabled && recipe.vibrate && 'vibrate' in navigator) navigator.vibrate(recipe.vibrate)
  // Partículas seguem prefers-reduced-motion, não o controle de som
  for (const [mode, delay] of recipe.particles ?? []) {
    if (delay) window.setTimeout(() => useParticles.getState().spawn(mode), delay)
    else spawn(mode)
  }
}

export function useFeedback() {
  return triggerFeedback
}
