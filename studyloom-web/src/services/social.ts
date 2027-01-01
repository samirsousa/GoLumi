// Porta de entrada dos dados de outros usuários. As telas de Ligas e Comunidade só conhecem este arquivo.
// TODO backend: trocar emptyApi pela versão do Supabase. Enquanto isso, não há participantes.

export interface LeagueMember {
  id: string
  // Só o nome de exibição. Nunca e-mail ou nome completo.
  name: string
  avatar: string
  weekXp: number
  streak: number
  isPro: boolean
}

export interface CommunityPost {
  id: string
  friend: string
  avatar: string
  title: string
  detail: string
}

export interface SocialApi {
  // Participantes da liga do usuário nesta semana, sem ele próprio
  listLeague: () => Promise<LeagueMember[]>
  listFeed: () => Promise<CommunityPost[]>
  sendCheer: (postId: string) => Promise<void>
}

const emptyApi: SocialApi = {
  listLeague: async () => [],
  listFeed: async () => [],
  sendCheer: async () => {
    throw new Error('Comunidade ainda sem servidor')
  },
}

export const socialApi: SocialApi = emptyApi
