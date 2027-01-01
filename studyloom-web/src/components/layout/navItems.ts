import type { IconName } from '../ui/Icon'

export interface NavItem {
  to: string
  icon: IconName
  label: string
  // Rotas que deixam este item marcado como ativo
  matches: string[]
  className?: string
}

// O primeiro grupo é o estudo; o segundo, o resto do app
export const sidebarItems: NavItem[][] = [
  [
    { to: '/', icon: 'route', label: 'Trilha do edital', matches: ['/', '/quiz'] },
    { to: '/erros', icon: 'notebook', label: 'Caderno de erros', matches: ['/erros'] },
    { to: '/prova', icon: 'clipboard', label: 'Rumo à prova', matches: ['/prova', '/provas', '/resumo'] },
    { to: '/perfil', icon: 'user', label: 'Perfil e desempenho', matches: ['/perfil'] },
  ],
  [
    { to: '/ligas', icon: 'trophy', label: 'Ligas', matches: ['/ligas'] },
    { to: '/comunidade', icon: 'users', label: 'Comunidade', matches: ['/comunidade'] },
    { to: '/loja', icon: 'shirt', label: 'Loja da Lumi', matches: ['/loja'] },
    { to: '/pro', icon: 'crown', label: 'GoLumi Pro', matches: ['/pro'], className: 'pro-tab' },
  ],
]

export const bottomItems: NavItem[] = [
  { to: '/', icon: 'route', label: 'Trilha', matches: ['/', '/quiz'] },
  { to: '/erros', icon: 'notebook', label: 'Erros', matches: ['/erros'] },
  { to: '/prova', icon: 'clipboard', label: 'Prova', matches: ['/prova', '/provas', '/resumo'] },
  { to: '/pro', icon: 'crown', label: 'Pro', matches: ['/pro'] },
  { to: '/perfil', icon: 'user', label: 'Perfil', matches: ['/perfil', '/comunidade', '/ligas', '/loja'] },
]
