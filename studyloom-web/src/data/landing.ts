import type { CareerId } from './careers'

// Números da página de apresentação. Ela abre antes das questões carregarem, então ficam anotados aqui.
// Ao incluir questões ou provas, atualize junto.
export const landingFacts = { questions: 3114, pastExams: 17 }

export const questionCounts: Record<CareerId, number> = {
  'pf-agente': 918,
  'pc-pe-agente': 595,
  'prf-policial': 987,
  'tj-pb-analista': 662,
  'trt-4-tecnico': 671,
  'receita-federal': 751,
  'sefaz-df-auditor': 1251,
  'inss-tecnico': 772,
  'pf-administrativo': 759,
}
