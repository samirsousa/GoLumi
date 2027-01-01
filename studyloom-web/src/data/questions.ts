export type QuestionType = 'multiple_choice' | 'true_false'

export type TopicId =
  | 'portugues'
  | 'constitucional'
  | 'raciocinio'
  | 'administrativo'
  | 'penal'
  | 'informatica'
  | 'processo-civil'
  | 'tributario'
  | 'previdenciario'
  | 'transito'
  | 'trabalho'
  | 'contabilidade'
  | 'etica'
  | 'fisica'
  | 'legislacao-especial'
  | 'direitos-humanos'
  | 'geopolitica'
  | 'estatistica'
  | 'auditoria'
  | 'economia'
  | 'gestao'
  | 'ingles'
  | 'dados'
  | 'lgpd'
  | 'processo-trabalho'
  | 'judiciario'
  | 'legislacao-pe'
  | 'legislacao-tributaria'
  | 'comercio'
  | 'aduaneira'
  | 'civil'
  | 'contabilidade-publica'
  | 'contratos'
  | 'direito-financeiro'
  | 'financeira'
  | 'conhecimentos-df'
  | 'legislacao-df'
  | 'legislacao-pf'

export interface Topic {
  id: TopicId
  icon: string
  subject: string
  pillar: 'nutrition' | 'workout'
  // Legenda do nó na Trilha
  caption: string
  // Conta para a conquista "Mestre da Lei Seca"
  isLaw: boolean
}

export const topics: Topic[] = [
  { id: 'portugues', icon: '📚', subject: 'Língua Portuguesa', pillar: 'nutrition', caption: 'Português', isLaw: false },
  { id: 'constitucional', icon: '⚖️', subject: 'Direito Constitucional', pillar: 'workout', caption: 'Constitucional', isLaw: true },
  { id: 'raciocinio', icon: '🧠', subject: 'Raciocínio Lógico', pillar: 'workout', caption: 'Raciocínio Lógico', isLaw: false },
  { id: 'administrativo', icon: '🏛️', subject: 'Direito Administrativo', pillar: 'nutrition', caption: 'Administrativo', isLaw: true },
  { id: 'penal', icon: '🚓', subject: 'Penal e Processo Penal', pillar: 'workout', caption: 'Penal & Processo Penal', isLaw: true },
  { id: 'informatica', icon: '💻', subject: 'Informática', pillar: 'nutrition', caption: 'Informática', isLaw: false },
  { id: 'processo-civil', icon: '📜', subject: 'Direito Processual Civil', pillar: 'workout', caption: 'Processo Civil', isLaw: true },
  { id: 'tributario', icon: '💰', subject: 'Direito Tributário', pillar: 'nutrition', caption: 'Tributário', isLaw: true },
  { id: 'previdenciario', icon: '🧓', subject: 'Direito Previdenciário', pillar: 'workout', caption: 'Previdenciário', isLaw: true },
  { id: 'transito', icon: '🚦', subject: 'Legislação de Trânsito', pillar: 'workout', caption: 'Trânsito', isLaw: true },
  { id: 'trabalho', icon: '👷', subject: 'Direito do Trabalho', pillar: 'nutrition', caption: 'Trabalho', isLaw: true },
  { id: 'contabilidade', icon: '🧮', subject: 'Contabilidade Geral', pillar: 'nutrition', caption: 'Contabilidade', isLaw: false },
  { id: 'etica', icon: '🤝', subject: 'Ética no Serviço Público', pillar: 'workout', caption: 'Ética', isLaw: true },
  { id: 'fisica', icon: '🧲', subject: 'Física', pillar: 'workout', caption: 'Física', isLaw: false },
  { id: 'legislacao-especial', icon: '📕', subject: 'Legislação Especial', pillar: 'nutrition', caption: 'Legislação Especial', isLaw: true },
  { id: 'direitos-humanos', icon: '🕊️', subject: 'Direitos Humanos', pillar: 'workout', caption: 'Direitos Humanos', isLaw: true },
  { id: 'geopolitica', icon: '🗺️', subject: 'Geopolítica', pillar: 'nutrition', caption: 'Geopolítica', isLaw: false },
  { id: 'estatistica', icon: '🎲', subject: 'Estatística', pillar: 'workout', caption: 'Estatística', isLaw: false },
  { id: 'auditoria', icon: '🔎', subject: 'Auditoria', pillar: 'workout', caption: 'Auditoria', isLaw: false },
  { id: 'economia', icon: '💹', subject: 'Economia e Finanças Públicas', pillar: 'nutrition', caption: 'Economia & Finanças', isLaw: false },
  { id: 'gestao', icon: '📋', subject: 'Administração e Governança', pillar: 'workout', caption: 'Administração & Governança', isLaw: false },
  { id: 'ingles', icon: '🗽', subject: 'Língua Inglesa', pillar: 'nutrition', caption: 'Inglês', isLaw: false },
  { id: 'dados', icon: '🗃️', subject: 'Fluência em Dados', pillar: 'workout', caption: 'Fluência em Dados', isLaw: false },
  { id: 'lgpd', icon: '🔐', subject: 'Proteção de Dados', pillar: 'nutrition', caption: 'Proteção de Dados', isLaw: true },
  { id: 'processo-trabalho', icon: '🧑‍⚖️', subject: 'Processo do Trabalho', pillar: 'workout', caption: 'Processo do Trabalho', isLaw: true },
  { id: 'judiciario', icon: '🌱', subject: 'Sustentabilidade e Combate ao Assédio', pillar: 'nutrition', caption: 'Normas do CNJ', isLaw: true },
  { id: 'legislacao-pe', icon: '🦀', subject: 'Legislação de Pernambuco', pillar: 'nutrition', caption: 'Legislação de PE', isLaw: true },
  { id: 'legislacao-tributaria', icon: '🧾', subject: 'Legislação Tributária Federal', pillar: 'workout', caption: 'Tributos Federais', isLaw: true },
  { id: 'comercio', icon: '🚢', subject: 'Comércio Internacional', pillar: 'nutrition', caption: 'Comércio Internacional', isLaw: false },
  { id: 'aduaneira', icon: '🛃', subject: 'Legislação Aduaneira', pillar: 'workout', caption: 'Aduaneira', isLaw: true },
  { id: 'civil', icon: '📗', subject: 'Direito Civil e Empresarial', pillar: 'nutrition', caption: 'Civil & Empresarial', isLaw: true },
  { id: 'contabilidade-publica', icon: '🏦', subject: 'Contabilidade Pública', pillar: 'nutrition', caption: 'Contabilidade Pública', isLaw: false },
  { id: 'contratos', icon: '📦', subject: 'Contratos e Materiais', pillar: 'nutrition', caption: 'Contratos & Materiais', isLaw: false },
  { id: 'direito-financeiro', icon: '🪙', subject: 'Direito Financeiro', pillar: 'workout', caption: 'Financeiro', isLaw: true },
  { id: 'financeira', icon: '➗', subject: 'Matemática Financeira', pillar: 'workout', caption: 'Matemática Financeira', isLaw: false },
  { id: 'conhecimentos-df', icon: '🏙️', subject: 'Conhecimentos sobre o DF', pillar: 'nutrition', caption: 'Distrito Federal', isLaw: false },
  { id: 'legislacao-df', icon: '📙', subject: 'Legislação Tributária do DF', pillar: 'workout', caption: 'Tributos do DF', isLaw: true },
  { id: 'legislacao-pf', icon: '🛂', subject: 'Legislação da Polícia Federal', pillar: 'workout', caption: 'Legislação da PF', isLaw: true },
]

export function topicById(id: TopicId) {
  return topics.find((t) => t.id === id)!
}

export interface Option {
  key: string
  text: string
}

export interface Question {
  id: string
  topicId: TopicId
  type: QuestionType
  // Assunto dentro da matéria. Aparece antes da resposta, então não pode dar pista.
  assunto: string
  timeLimit: number
  question: string
  options: Option[]
  answer: string
  // Só aparecem depois da resposta
  explanation: string
  tip: string
  // Base legal, conferida em 31/12/2026 no texto oficial: Câmara dos Deputados, Assembleia Legislativa de PE,
  // SINJ-DF, CNJ ou Conselho Federal de Contabilidade. Matérias sem lei, como Português, não têm.
  source?: string
}

export const QUESTION_XP = 10

// Banco em memória. data/bankLoader.ts carrega as matérias do concurso e, depois, as demais. TODO backend: virá da API.
export let questions: Question[] = []
let byId = new Map<string, Question>()
let generate: (id: string) => Question | undefined = () => undefined

export interface CalcModel {
  id: string
  topicId: TopicId
  assunto: string
}

// Modelos de questão de cálculo, carregados de data/generated.ts
export let calcModels: CalcModel[] = []

export function setQuestions(list: Question[]) {
  questions = list
  byId = new Map(list.map((q) => [q.id, q]))
}

export function setGenerator(build: typeof generate, models: CalcModel[]) {
  generate = build
  calcModels = models
}

// Questão de cálculo criada pelo app: o id guarda o modelo e os números, e por isso ela pode ser refeita
export function questionById(id: string) {
  return byId.get(id) ?? generate(id)
}

// Nas questões geradas, o histórico e o XP do dia contam por modelo, e não por versão com outros números
export function statKey(id: string) {
  return id.replace(/^(gen-[a-z0-9]+)-.+$/, '$1')
}
