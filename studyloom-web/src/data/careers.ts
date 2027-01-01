import { calcModels, questions, type QuestionType, type TopicId } from './questions'
import type { AccessoryKey, EpicId } from './wardrobe'
import { asset } from '../utils/asset'

export type AreaId = 'policiais' | 'tribunais' | 'fiscais' | 'administrativo'

export type CareerId =
  | 'pf-agente'
  | 'pc-pe-agente'
  | 'prf-policial'
  | 'tj-pb-analista'
  | 'trt-4-tecnico'
  | 'receita-federal'
  | 'sefaz-df-auditor'
  | 'inss-tecnico'
  | 'pf-administrativo'

// Visual da Lumi em cada área: uma fantasia épica ou um acessório da pose Padrão
export type Outfit = { type: 'epic'; id: EpicId } | { type: 'accessory'; key: AccessoryKey }

// Preferência escolhida na abertura. Reúne vários concursos e define o uniforme da Lumi.
export interface Area {
  id: AreaId
  icon: string
  title: string
  desc: string
  outfit: Outfit
  outfitImg: string
}

export const areas: Area[] = [
  {
    id: 'policiais',
    icon: '🚓',
    title: 'Carreiras Policiais',
    desc: 'Polícia Federal, Polícia Civil e PRF.',
    outfit: { type: 'epic', id: 'auditor' },
    outfitImg: asset('/assets/lumi-auditor.webp'),
  },
  {
    id: 'tribunais',
    icon: '⚖️',
    title: 'Tribunais',
    desc: 'Tribunais de Justiça e do Trabalho.',
    outfit: { type: 'epic', id: 'judge' },
    outfitImg: asset('/assets/lumi-judge.webp'),
  },
  {
    id: 'fiscais',
    icon: '📊',
    title: 'Carreiras Fiscais',
    desc: 'Receita Federal e Secretarias da Fazenda.',
    // Provisório, até existir uma fantasia própria
    outfit: { type: 'accessory', key: 'glasses' },
    outfitImg: asset('/assets/lumi-hero-glasses.webp'),
  },
  {
    id: 'administrativo',
    icon: '🏢',
    title: 'INSS & Administrativo',
    desc: 'Cargos administrativos de nível médio.',
    // Provisório, até existir uma fantasia própria
    outfit: { type: 'accessory', key: 'headphones' },
    outfitImg: asset('/assets/lumi-hero-headphones.webp'),
  },
]

// Bloco da prova objetiva, com o número de itens e a nota mínima do edital
export interface ExamBlock {
  label: string
  // Nota mínima do bloco. Sem ela, o edital cobra só a nota do conjunto.
  min?: number
  // Pontos por acerto. Padrão: 1.
  weight?: number
  // Itens por matéria. O edital fixa só o total do bloco; a divisão interna é nossa.
  items: Partial<Record<TopicId, number>>
}

// Prova completa. Só existe onde o edital foi conferido e há questões para preencher todos os blocos.
export interface FullExam {
  source: string
  // Nota mínima do conjunto, em pontos
  minTotal: number
  // O edital fixa o mínimo em número de acertos, sem descontar os erros
  minByHits?: boolean
  minutes: number
  timeNote: string
  blocks: ExamBlock[]
  // O edital fixa também o número de questões por matéria
  fixedSplit?: boolean
  // Quem zera uma disciplina é eliminado. A lista traz as matérias que o edital conta como uma só.
  noZero?: TopicId[]
}

// Concurso-alvo. Cada um tem a própria trilha.
export interface Career {
  id: CareerId
  areaId: AreaId
  icon: string
  // Nome curto, usado no foco do painel direito, no Perfil e no simulado
  label: string
  // Nome completo, usado no card de escolha
  title: string
  // Situação em poucas palavras, no card de escolha
  status: string
  // Título do módulo no banner da Trilha
  moduleTitle: string
  // Matérias na ordem da Trilha
  topics: TopicId[]
  // Situação do concurso em OUTLOOK_DATE. Revise antes de cada publicação do app.
  outlook: string
  // Matérias do edital que a trilha ainda não cobre
  missing: string
  // Data da prova objetiva no edital, para a contagem regressiva
  examDate?: string
  // Formato da prova. Sem ele, a trilha mistura múltipla escolha e Certo ou Errado.
  format?: QuestionType
  fullExam?: FullExam
}

export const OUTLOOK_DATE = '31/12/2026'

export const careers: Career[] = [
  {
    id: 'pf-agente',
    areaId: 'policiais',
    icon: '🚓',
    label: 'Polícia Federal',
    title: 'Polícia Federal: Agente',
    status: 'Sem edital de 2027. Segue o de 2025.',
    moduleTitle: 'Polícia Federal: Penal, Informática & Constitucional',
    topics: [
      'penal',
      'constitucional',
      'portugues',
      'informatica',
      'contabilidade',
      'raciocinio',
      'administrativo',
      'legislacao-especial',
      'legislacao-pf',
      'estatistica',
    ],
    outlook: 'O edital de 2027 ainda não foi autorizado. A trilha segue o último edital de Agente, de 2025, com itens de Certo ou Errado.',
    missing: 'parte das leis especiais, da Estatística e da Informática do edital',
    format: 'true_false',
    // Edital PF nº 1/2025, quadro do Agente e nota mínima por bloco
    fullExam: {
      source: 'edital da Polícia Federal de 2025',
      minTotal: 48,
      minutes: 210,
      timeNote: 'A prova de 2025 tinha 4h30 para a objetiva e a discursiva. Aqui são 3h30, com 1 hora reservada para a discursiva.',
      blocks: [
        {
          label: 'Bloco I',
          min: 6,
          items: { penal: 12, portugues: 12, constitucional: 8, administrativo: 8, raciocinio: 5, 'legislacao-especial': 5, 'legislacao-pf': 5, estatistica: 5 },
        },
        {
          label: 'Bloco II',
          min: 3,
          items: { informatica: 36 },
        },
        {
          label: 'Bloco III',
          min: 2,
          items: { contabilidade: 24 },
        },
      ],
    },
  },
  {
    id: 'pc-pe-agente',
    areaId: 'policiais',
    icon: '🕵️',
    label: 'Polícia Civil PE',
    title: 'Polícia Civil de Pernambuco: Agente',
    status: 'Edital publicado. Prova em 07/03/2027.',
    moduleTitle: 'Polícia Civil PE: Penal, Constitucional & Português',
    examDate: '2027-03-07',
    topics: [
      'penal',
      'constitucional',
      'administrativo',
      'portugues',
      'informatica',
      'raciocinio',
      'contabilidade',
      'legislacao-pe',
      'estatistica',
    ],
    outlook: 'Edital de 2026 do Cebraspe, com questões de cinco alternativas. As inscrições já terminaram, e a prova de Agente é em 07/03/2027.',
    missing: 'a Lei Complementar Estadual nº 317/2015 e parte das outras leis de Pernambuco',
    format: 'multiple_choice',
    // Edital PCPE nº 1/2026, itens 7.1.1, 7.2 e 8.11.4
    fullExam: {
      source: 'edital da Polícia Civil PE de 2026',
      minTotal: 30,
      minutes: 180,
      timeNote: 'A prova tem 4 horas para a objetiva e a discursiva. Aqui são 3 horas, com 1 hora reservada para a discursiva.',
      blocks: [
        {
          label: 'Noções de Direito',
          items: { penal: 8, constitucional: 4, administrativo: 4, 'legislacao-pe': 4 },
        },
        {
          label: 'Conhecimentos específicos',
          items: { portugues: 13, informatica: 8, raciocinio: 8, contabilidade: 7, estatistica: 4 },
        },
      ],
    },
  },
  {
    id: 'prf-policial',
    areaId: 'policiais',
    icon: '🛣️',
    label: 'PRF',
    title: 'PRF: Policial Rodoviário Federal',
    status: 'Sem edital de 2027. Segue o de 2021.',
    moduleTitle: 'PRF: Trânsito, Português & Penal',
    topics: [
      'transito',
      'portugues',
      'legislacao-especial',
      'penal',
      'raciocinio',
      'fisica',
      'constitucional',
      'informatica',
      'administrativo',
      'direitos-humanos',
      'etica',
      'geopolitica',
    ],
    outlook: 'O novo edital ainda não foi autorizado. A trilha segue o último, de 2021, com itens de Certo ou Errado.',
    missing: 'resoluções do Contran, Língua Estrangeira, a redação e parte das leis especiais e da ética pública do edital',
    format: 'true_false',
    // Edital PRF nº 1/2021, itens 8.1, 8.2 e 9.12.4
    fullExam: {
      source: 'edital da PRF de 2021',
      minTotal: 50,
      minutes: 210,
      timeNote: 'A prova de 2021 tinha 4h30 para a objetiva e a redação. Aqui são 3h30, com 1 hora reservada para a redação.',
      blocks: [
        {
          label: 'Bloco I',
          min: 15,
          items: { portugues: 16, raciocinio: 9, informatica: 9, fisica: 9, etica: 6, geopolitica: 6 },
        },
        { label: 'Bloco II', min: 10, items: { transito: 30 } },
        {
          label: 'Bloco III',
          min: 10,
          items: { penal: 10, 'legislacao-especial': 8, constitucional: 7, administrativo: 6, 'direitos-humanos': 4 },
        },
      ],
    },
  },
  {
    id: 'tj-pb-analista',
    areaId: 'tribunais',
    icon: '⚖️',
    label: 'TJ PB',
    title: 'TJ da Paraíba: Analista Judiciário',
    status: 'Edital publicado. Prova em 24/01/2027.',
    moduleTitle: 'TJ PB: Processo Civil, Constitucional & Penal',
    examDate: '2027-01-24',
    topics: [
      'constitucional',
      'administrativo',
      'processo-civil',
      'civil',
      'penal',
      'portugues',
      'informatica',
      'lgpd',
      'etica',
      'judiciario',
      'gestao',
    ],
    outlook: 'Edital de 2026 da FGV, com questões de cinco alternativas. As inscrições já terminaram, e a prova é em 24/01/2027.',
    missing: 'Direito de Família, Sucessões e contratos em espécie, dentro de Direito Civil',
    format: 'multiple_choice',
    // Edital TJPB 2026, itens 10.8.3 e 10.12: aprovação com 60% dos pontos
    fullExam: {
      source: 'edital do TJ PB de 2026',
      minTotal: 36,
      minutes: 240,
      timeNote: 'A prova tem 5 horas para a objetiva e a discursiva. Aqui são 4 horas, com 1 hora reservada para a discursiva.',
      blocks: [
        {
          label: 'Conhecimentos gerais',
          items: { portugues: 10, etica: 2, judiciario: 2, gestao: 1, informatica: 3, lgpd: 2 },
        },
        {
          label: 'Direito',
          items: { constitucional: 8, administrativo: 9, civil: 8, 'processo-civil': 9, penal: 6 },
        },
      ],
    },
  },
  {
    id: 'trt-4-tecnico',
    areaId: 'tribunais',
    icon: '👷',
    label: 'TRT 4',
    title: 'TRT 4 (RS): Técnico Judiciário',
    status: 'Edital publicado. Prova em 31/01/2027.',
    moduleTitle: 'TRT 4: Português, Trabalho & Constitucional',
    examDate: '2027-01-31',
    topics: [
      'portugues',
      'trabalho',
      'processo-trabalho',
      'constitucional',
      'administrativo',
      'gestao',
      'raciocinio',
      'estatistica',
      'judiciario',
      'direitos-humanos',
      'informatica',
    ],
    outlook: 'Edital da FCC para a Área Administrativa, com questões de cinco alternativas. A prova é em 31/01/2027.',
    missing: 'o Regimento Interno e o Código de Ética do TRT 4 e a Resolução CSJT nº 360',
    format: 'multiple_choice',
    // Edital TRT 4 nº 1/2026, itens 10.1 e 12.1 a 12.3. Média ponderada 6,00 de 10 equivale a 54 de 90 pontos.
    fullExam: {
      source: 'edital do TRT 4 de 2026',
      minTotal: 54,
      minutes: 180,
      timeNote: 'A prova tem 4 horas para a objetiva e a redação. Aqui são 3 horas, com 1 hora reservada para a redação. A nota mínima do edital é 6 em 10, com peso 2 para os específicos, o que equivale a 54 de 90 pontos.',
      blocks: [
        {
          label: 'Conhecimentos gerais',
          items: { portugues: 10, raciocinio: 5, estatistica: 2, judiciario: 4, 'direitos-humanos': 3, informatica: 6 },
        },
        {
          label: 'Conhecimentos específicos',
          weight: 2,
          items: { trabalho: 7, 'processo-trabalho': 6, constitucional: 6, administrativo: 6, gestao: 5 },
        },
      ],
    },
  },
  {
    id: 'receita-federal',
    areaId: 'fiscais',
    icon: '🦁',
    label: 'Receita Federal',
    title: 'Receita Federal: Auditor e Analista',
    status: 'Inscrições até 04/02/2027. Prova em 21/03/2027.',
    moduleTitle: 'Receita Federal: Tributário, Previdenciário & Constitucional',
    examDate: '2027-03-21',
    topics: [
      'tributario',
      'contabilidade',
      'legislacao-tributaria',
      'previdenciario',
      'comercio',
      'aduaneira',
      'auditoria',
      'portugues',
      'constitucional',
      'administrativo',
      'dados',
      'ingles',
      'raciocinio',
      'estatistica',
      'economia',
      'gestao',
    ],
    outlook: 'Edital de 2026 da FGV, com questões de cinco alternativas. Inscrições até 04/02/2027 e provas em 21/03/2027.',
    missing: 'os tópicos mais avançados, como preços de transferência e reorganizações societárias',
    format: 'multiple_choice',
    // Edital RFB nº 1/2026, quadro do Auditor-Fiscal e itens 9.1 e 9.6.12
    fullExam: {
      source: 'edital da Receita Federal de 2026, para Auditor-Fiscal',
      minTotal: 110,
      minutes: 420,
      timeNote: 'São dois turnos de 4 horas, e o da manhã inclui a discursiva. Aqui são 7 horas ao todo, com 1 hora reservada para a discursiva. Faça um bloco por dia, se preferir: o tempo para quando você sai. Os específicos têm peso 2, e quem zera uma disciplina é eliminado.',
      blocks: [
        {
          label: 'Conhecimentos básicos',
          min: 30,
          items: { portugues: 10, ingles: 6, raciocinio: 3, estatistica: 3, constitucional: 8, administrativo: 8, economia: 6, gestao: 6, dados: 10 },
        },
        {
          label: 'Conhecimentos específicos',
          min: 80,
          weight: 2,
          items: { contabilidade: 12, auditoria: 10, tributario: 12, previdenciario: 10, 'legislacao-tributaria': 12, comercio: 12, aduaneira: 12 },
        },
      ],
      fixedSplit: true,
      noZero: ['raciocinio', 'estatistica'],
    },
  },
  {
    id: 'sefaz-df-auditor',
    areaId: 'fiscais',
    icon: '🏛️',
    label: 'SEFAZ DF',
    title: 'SEFAZ do DF: Auditor Fiscal',
    status: 'Edital previsto. Segue o de 2019.',
    moduleTitle: 'SEFAZ DF: Tributário, Administrativo & Constitucional',
    topics: [
      'tributario',
      'contabilidade',
      'auditoria',
      'legislacao-df',
      'direito-financeiro',
      'administrativo',
      'constitucional',
      'civil',
      'penal',
      'portugues',
      'informatica',
      'economia',
      'contabilidade-publica',
      'financeira',
      'estatistica',
      'raciocinio',
      'conhecimentos-df',
    ],
    outlook: 'O novo edital é esperado, mas ainda não foi publicado. A trilha segue o último, de 2019, com itens de Certo ou Errado.',
    missing: 'as leis distritais de cada imposto e do processo administrativo fiscal',
    format: 'true_false',
    // Edital SEEC/DF nº 1/2019, quadro de provas e itens 9.1 e 9.12.4
    fullExam: {
      source: 'edital da SEFAZ DF de 2019',
      minTotal: 96,
      minByHits: true,
      minutes: 300,
      timeNote: 'O tempo é o da prova objetiva de 2019, de 5 horas. O edital pede 48 pontos em cada prova. Na classificação, a segunda vale três vezes mais que a primeira. Em Legislação Tributária, usamos a Lei Orgânica e as leis complementares nacionais, porque as leis distritais de cada imposto ainda não estão na trilha.',
      blocks: [
        {
          label: 'Conhecimentos básicos (P1)',
          min: 48,
          items: { portugues: 10, 'conhecimentos-df': 2, 'contabilidade-publica': 8, administrativo: 10, constitucional: 10, civil: 6, penal: 4, economia: 10, informatica: 10, financeira: 4, estatistica: 3, raciocinio: 3 },
        },
        {
          label: 'Conhecimentos específicos (P2)',
          min: 48,
          items: { auditoria: 20, contabilidade: 15, 'direito-financeiro': 5, tributario: 15, 'legislacao-df': 25 },
        },
      ],
      fixedSplit: true,
    },
  },
  {
    id: 'inss-tecnico',
    areaId: 'administrativo',
    icon: '🏢',
    label: 'INSS',
    title: 'INSS: Técnico do Seguro Social',
    status: 'Sem edital de 2027. Segue o de 2022.',
    moduleTitle: 'INSS: Previdenciário, Português & Administrativo',
    topics: ['previdenciario', 'portugues', 'constitucional', 'administrativo', 'etica', 'informatica', 'raciocinio'],
    outlook: 'O novo concurso ainda não foi autorizado. A trilha segue o último edital de Técnico, de 2022, com itens de Certo ou Errado.',
    missing: 'parte da legislação previdenciária',
    format: 'true_false',
    // Edital INSS nº 1/2022, itens 7.1, 8.1 e 8.13.4
    fullExam: {
      source: 'edital do INSS de 2022',
      minTotal: 36,
      minutes: 210,
      timeNote: 'O tempo é o da prova objetiva de 2022, de 3h30.',
      blocks: [
        {
          label: 'Conhecimentos básicos',
          min: 10,
          items: { portugues: 14, constitucional: 8, administrativo: 8, raciocinio: 7, informatica: 7, etica: 6 },
        },
        {
          label: 'Conhecimentos específicos',
          min: 21,
          items: { previdenciario: 70 },
        },
      ],
    },
  },
  {
    id: 'pf-administrativo',
    areaId: 'administrativo',
    icon: '🗂️',
    label: 'PF Administrativo',
    title: 'PF: Agente Administrativo',
    status: 'Sem edital de 2027. Segue o de 2025.',
    moduleTitle: 'PF Administrativo: Português, Administrativo & Constitucional',
    topics: [
      'portugues',
      'administrativo',
      'constitucional',
      'gestao',
      'contratos',
      'legislacao-pf',
      'etica',
      'informatica',
      'raciocinio',
    ],
    outlook: 'Não há novo edital publicado. A trilha segue o último, de 2025, com itens de Certo ou Errado.',
    missing: 'os decretos e as instruções normativas sobre contratos e convênios',
    format: 'true_false',
    // Edital PF Administrativo nº 1/2025, quadro de provas e item 8.11.4
    fullExam: {
      source: 'edital da PF Administrativo de 2025',
      minTotal: 36,
      minutes: 210,
      timeNote: 'A prova de 2025 tinha 4h30 para a objetiva e a discursiva. Aqui são 3h30, com 1 hora reservada para a discursiva.',
      blocks: [
        {
          label: 'Conhecimentos básicos',
          min: 10,
          items: { portugues: 16, raciocinio: 12, informatica: 12, etica: 10 },
        },
        {
          label: 'Conhecimentos específicos',
          min: 21,
          items: { constitucional: 14, administrativo: 14, gestao: 18, contratos: 10, 'legislacao-pf': 14 },
        },
      ],
    },
  },
]

export const DEFAULT_CAREER_ID: CareerId = 'tj-pb-analista'

// Progresso salvo antes da divisão por concurso guardava a área: cai no primeiro concurso dela.
// Id desconhecido cai no concurso padrão.
export function careerById(id: string): Career {
  return (
    careers.find((c) => c.id === id) ??
    careers.find((c) => c.areaId === id) ??
    careers.find((c) => c.id === DEFAULT_CAREER_ID)!
  )
}

export function areaById(id: AreaId) {
  return areas.find((a) => a.id === id)!
}

export function careersByArea(id: AreaId) {
  return careers.filter((c) => c.areaId === id)
}

// Modelos de cálculo das matérias do concurso
export function careerModels(career: Career) {
  return calcModels.filter((m) => career.topics.includes(m.topicId))
}

// Questões que valem para a trilha do concurso
export function careerQuestions(career: Career) {
  return questions.filter(
    (q) => career.topics.includes(q.topicId) && (!career.format || q.type === career.format),
  )
}
