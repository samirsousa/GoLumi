import { create } from 'zustand'
import type { CareerId } from '../data/careers'

interface IntroState {
  // Abertura pedida de novo pelo botão "Rever abertura"
  replayOpen: boolean
  // Concurso já escolhido na apresentação: a abertura pula essa pergunta
  careerId: CareerId | null
  replay: (careerId?: CareerId) => void
  close: () => void
}

export const useIntroStore = create<IntroState>((set) => ({
  replayOpen: false,
  careerId: null,
  replay: (careerId) => set({ replayOpen: true, careerId: careerId ?? null }),
  close: () => set({ replayOpen: false, careerId: null }),
}))
