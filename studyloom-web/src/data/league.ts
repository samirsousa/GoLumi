// Escada de ligas por cargo: Técnico, Analista, Auditor e Magistratura.
// Todos começam na primeira. TODO backend: a liga atual de cada usuário vem do servidor.
export const LEAGUES = ['Liga Técnico', 'Liga Analista', 'Liga Auditor', 'Liga Magistratura']
export const LEAGUE_NAME = LEAGUES[0]
export const NEXT_LEAGUE_NAME = LEAGUES[1]
// Quantos concurseiros sobem de liga no fim da semana
export const PROMOTION_SLOTS = 3
// Com menos gente que isso, contando o usuário, o ranking não abre
export const MIN_LEAGUE_SIZE = 5
// A meta da semana é a meta diária vezes estes dias
export const WEEK_GOAL_DAYS = 5
