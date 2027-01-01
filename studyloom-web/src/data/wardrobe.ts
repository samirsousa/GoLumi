import type { AreaId } from './careers'
import { asset } from '../utils/asset'

export type FurKey = 'classic' | 'urban-grey' | 'cream'
export type AccessoryKey = 'none' | 'glasses' | 'headphones' | 'both'
export type BasePoseKey = 'hero' | 'coach' | 'celebrate'
export type EpicId = 'dino' | 'judge' | 'auditor' | 'fiscal' | 'servidor'

export interface FurOption {
  key: FurKey
  label: string
  swatch: string
}

export interface AccessoryOption {
  key: AccessoryKey
  label: string
  // Imagem própria da Lumi com o acessório, só na pose Padrão (hero)
  look?: { imgPath: string; skinTitle: string }
}

export interface BasePose {
  key: BasePoseKey
  label: string
  imgPath: string
  skinTitle: string
}

// Como cada fantasia épica é liberada
export type EpicUnlock =
  | { type: 'xp'; cost: number }
  // Uniforme dos concursos de uma área
  | { type: 'contest'; areaId: AreaId }

export interface EpicCostume {
  id: EpicId
  imgPath: string
  imgAlt: string
  skinTitle: string
  cardTitle: string
  unlockReq: string
  unlock: EpicUnlock
}

export const furOptions: FurOption[] = [
  {
    key: 'classic',
    label: 'Laranja',
    swatch: 'linear-gradient(135deg, #FF5722, #FB923C)',
  },
  {
    key: 'urban-grey',
    label: 'Cinza',
    swatch: 'linear-gradient(135deg, #64748B, #CBD5E1)',
  },
  {
    key: 'cream',
    label: 'Creme',
    swatch: 'linear-gradient(135deg, #FDE68A, #FFFBEB)',
  },
]

export const accessoryOptions: AccessoryOption[] = [
  { key: 'none', label: 'Nenhum' },
  {
    key: 'glasses',
    label: 'Óculos',
    look: {
      imgPath: asset('/assets/lumi-hero-glasses.webp'),
      skinTitle: 'Lumi de óculos',
    },
  },
  {
    key: 'headphones',
    label: 'Fones',
    look: {
      imgPath: asset('/assets/lumi-hero-headphones.webp'),
      skinTitle: 'Lumi de fones',
    },
  },
  {
    key: 'both',
    label: 'Óculos e fones',
    look: {
      imgPath: asset('/assets/lumi-hero-both.webp'),
      skinTitle: 'Lumi de óculos e fones',
    },
  },
]

// Os acessórios só têm imagem na pose Padrão. Escolher um acessório equipa essa pose.
export const ACCESSORY_POSE: BasePoseKey = 'hero'

export const basePoses: BasePose[] = [
  {
    key: 'hero',
    label: 'Padrão',
    imgPath: asset('/assets/lumi-hero.webp'),
    skinTitle: 'Lumi aprovada',
  },
  {
    key: 'coach',
    label: 'Mentora',
    imgPath: asset('/assets/lumi-coach.webp'),
    skinTitle: 'Lumi mentora',
  },
  {
    key: 'celebrate',
    label: 'Comemorando',
    imgPath: asset('/assets/lumi-celebrate.webp'),
    skinTitle: 'Lumi comemorando a posse',
  },
]

export const epicCostumes: EpicCostume[] = [
  {
    id: 'dino',
    imgPath: asset('/assets/lumi-dino.webp'),
    imgAlt: 'Lumi Pijama de Dinossauro 3D',
    skinTitle: 'Lumi de pijama de dinossauro',
    cardTitle: 'Pijama de dinossauro',
    unlockReq: 'Custa 500 XP, pagos uma vez.',
    unlock: { type: 'xp', cost: 500 },
  },
  {
    id: 'judge',
    imgPath: asset('/assets/lumi-judge.webp'),
    imgAlt: 'Lumi Toga de Juiz Magistrado 3D',
    skinTitle: 'Lumi de toga',
    cardTitle: 'Toga',
    unlockReq: 'Uniforme dos concursos de Tribunais.',
    unlock: { type: 'contest', areaId: 'tribunais' },
  },
  {
    // O id é o antigo, para quem já usa. A imagem é a do agente.
    id: 'auditor',
    imgPath: asset('/assets/lumi-auditor.webp'),
    imgAlt: 'Lumi com colete preto de agente e distintivo',
    skinTitle: 'Lumi de colete tático',
    cardTitle: 'Colete tático',
    unlockReq: 'Uniforme das carreiras policiais.',
    unlock: { type: 'contest', areaId: 'policiais' },
  },
  {
    id: 'fiscal',
    imgPath: asset('/assets/lumi-fiscal.webp'),
    imgAlt: 'Lumi de óculos, colete social verde, gravata e calculadora',
    skinTitle: 'Lumi de colete e calculadora',
    cardTitle: 'Colete e calculadora',
    unlockReq: 'Uniforme das carreiras fiscais.',
    unlock: { type: 'contest', areaId: 'fiscais' },
  },
  {
    id: 'servidor',
    imgPath: asset('/assets/lumi-servidor.webp'),
    imgAlt: 'Lumi de camisa, gravata, crachá de servidor e prancheta',
    skinTitle: 'Lumi de gravata e crachá',
    cardTitle: 'Gravata e crachá',
    unlockReq: 'Uniforme do INSS e da área administrativa.',
    unlock: { type: 'contest', areaId: 'administrativo' },
  },
]

export const STREAK_FREEZE_COST = 200
export const MAX_STREAK_FREEZES = 1
