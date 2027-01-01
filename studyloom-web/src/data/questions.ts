import { administrativo } from './bank/administrativo.ts'
import { constitucional } from './bank/constitucional.ts'
import { contabilidade } from './bank/contabilidade.ts'
import { direitosHumanos } from './bank/direitos-humanos.ts'
import { etica } from './bank/etica.ts'
import { fisica } from './bank/fisica.ts'
import { geopolitica } from './bank/geopolitica.ts'
import { informatica } from './bank/informatica.ts'
import { legislacaoEspecial } from './bank/legislacao-especial.ts'
import { administrativoMulti } from './bank/multi-administrativo.ts'
import { constitucionalMulti } from './bank/multi-constitucional.ts'
import { contabilidadeMulti } from './bank/multi-contabilidade.ts'
import { informaticaMulti } from './bank/multi-informatica.ts'
import { penalMulti } from './bank/multi-penal.ts'
import { portuguesMulti } from './bank/multi-portugues.ts'
import { previdenciarioMulti } from './bank/multi-previdenciario.ts'
import { processoCivilMulti } from './bank/multi-processo-civil.ts'
import { raciocinioMulti } from './bank/multi-raciocinio.ts'
import { trabalhoMulti } from './bank/multi-trabalho.ts'
import { tributarioMulti } from './bank/multi-tributario.ts'
import { penal } from './bank/penal.ts'
import { portugues } from './bank/portugues.ts'
import { previdenciario } from './bank/previdenciario.ts'
import { raciocinio } from './bank/raciocinio.ts'
import { transito } from './bank/transito.ts'
import { tributario } from './bank/tributario.ts'
import { auditoria } from './bank/auditoria.ts'
import { civil } from './bank/civil.ts'
import { conhecimentosDf } from './bank/conhecimentos-df.ts'
import { contabilidadePublica } from './bank/contabilidade-publica.ts'
import { contratos } from './bank/contratos.ts'
import { direitoFinanceiro } from './bank/direito-financeiro.ts'
import { economia } from './bank/economia.ts'
import { estatistica } from './bank/estatistica.ts'
import { financeira } from './bank/financeira.ts'
import { gestao } from './bank/gestao.ts'
import { informatica2 } from './bank/informatica-2.ts'
import { legislacaoDf } from './bank/legislacao-df.ts'
import { legislacaoPf } from './bank/legislacao-pf.ts'
import { aduaneiraMulti } from './bank/multi-aduaneira.ts'
import { auditoriaMulti } from './bank/multi-auditoria.ts'
import { civilMulti } from './bank/multi-civil.ts'
import { comercioMulti } from './bank/multi-comercio.ts'
import { dadosMulti } from './bank/multi-dados.ts'
import { direitosHumanosMulti } from './bank/multi-direitos-humanos.ts'
import { economiaMulti } from './bank/multi-economia.ts'
import { estatisticaMulti } from './bank/multi-estatistica.ts'
import { eticaMulti } from './bank/multi-etica.ts'
import { gestaoMulti } from './bank/multi-gestao.ts'
import { inglesMulti } from './bank/multi-ingles.ts'
import { judiciarioMulti } from './bank/multi-judiciario.ts'
import { legislacaoPeMulti } from './bank/multi-legislacao-pe.ts'
import { legislacaoTributariaMulti } from './bank/multi-legislacao-tributaria.ts'
import { lgpdMulti } from './bank/multi-lgpd.ts'
import { processoTrabalhoMulti } from './bank/multi-processo-trabalho.ts'
import { aduaneira2Multi } from './bank/multi-aduaneira-2.ts'
import { auditoria2Multi } from './bank/multi-auditoria-2.ts'
import { comercio2Multi } from './bank/multi-comercio-2.ts'
import { dados2Multi } from './bank/multi-dados-2.ts'
import { legislacaoTributaria2Multi } from './bank/multi-legislacao-tributaria-2.ts'
import { previdenciario2Multi } from './bank/multi-previdenciario-2.ts'
import { direitosHumanos2 } from './bank/direitos-humanos-2.ts'
import { etica2 } from './bank/etica-2.ts'
import { geopolitica2 } from './bank/geopolitica-2.ts'
import { civil2Multi } from './bank/multi-civil-2.ts'
import { direitosHumanos2Multi } from './bank/multi-direitos-humanos-2.ts'
import { economia2Multi } from './bank/multi-economia-2.ts'
import { estatistica2Multi } from './bank/multi-estatistica-2.ts'
import { etica2Multi } from './bank/multi-etica-2.ts'
import { gestao2Multi } from './bank/multi-gestao-2.ts'
import { ingles2Multi } from './bank/multi-ingles-2.ts'
import { judiciario2Multi } from './bank/multi-judiciario-2.ts'
import { legislacaoPe2Multi } from './bank/multi-legislacao-pe-2.ts'
import { lgpd2Multi } from './bank/multi-lgpd-2.ts'
import { processoTrabalho2Multi } from './bank/multi-processo-trabalho-2.ts'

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

const trueFalse: Option[] = [
  { key: 'C', text: 'CERTO' },
  { key: 'E', text: 'ERRADO' },
]

function choices(...texts: string[]): Option[] {
  return texts.map((text, i) => ({ key: 'ABCDE'[i], text }))
}

// Questões originais, sem vínculo com prova ou banca.
// Conferidas em editais e na legislação, sem revisão de professor.
// A trilha de cada concurso escolhe matérias e formato em data/careers.ts. TODO backend: virão da API.
const baseQuestions: Question[] = [
  // Língua Portuguesa
  {
    id: 'por-crase-1',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Crase',
    timeLimit: 75,
    question: 'Assinale a alternativa em que o acento indicativo de crase foi empregado corretamente.',
    options: choices(
      'O candidato começou à revisar o edital logo cedo.',
      'A banca respondeu à todos os recursos dentro do prazo.',
      'O resultado preliminar foi comunicado à ela por e-mail.',
      'A comissão compareceu à reunião marcada para segunda-feira.',
      'O fiscal entregou o caderno de provas à um candidato.',
    ),
    answer: 'D',
    explanation:
      '"Comparecer" pede a preposição "a", e "reunião" aceita o artigo "a": a + a = à. Não há crase antes de verbo (A), do pronome indefinido "todos" (B), de pronome pessoal (C) nem do artigo indefinido "um" (E).',
    tip: 'Troque a palavra feminina por uma masculina. Se aparecer "ao", há crase: compareceu ao encontro, compareceu à reunião.',
  },
  {
    id: 'por-aspirar',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Regência verbal',
    timeLimit: 60,
    question:
      'Julgue o item: em "Os servidores aspiram ao cargo de chefia", trocar "ao cargo" por "o cargo" manteria a correção gramatical e o sentido original.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'No sentido de desejar, "aspirar" exige a preposição "a". Sem ela, o verbo passa a significar inalar ou sugar, o que muda o sentido da frase.',
    tip: 'Aspirar a algo é desejar. Aspirar algo é inalar.',
  },
  {
    id: 'por-obedecer',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Regência e pronome relativo',
    timeLimit: 75,
    question: 'Assinale a alternativa que respeita a regência verbal segundo a norma-padrão.',
    options: choices(
      'As normas que os candidatos devem obedecer estão no edital.',
      'As normas a que os candidatos devem obedecer estão no edital.',
      'As normas de que os candidatos devem obedecer estão no edital.',
      'As normas com que os candidatos devem obedecer estão no edital.',
      'As normas em que os candidatos devem obedecer estão no edital.',
    ),
    answer: 'B',
    explanation:
      'Quem obedece, obedece a algo. A preposição "a" exigida pelo verbo vem antes do pronome relativo: "a que". Em A falta a preposição; em C, D e E ela foi trocada.',
    tip: 'Reescreva em ordem direta para achar a preposição: os candidatos devem obedecer às normas.',
  },
  {
    id: 'por-crase-possessivo',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Crase',
    timeLimit: 60,
    question:
      'Julgue o item: em "O diretor referiu-se à sua proposta", a retirada do acento grave manteria a correção gramatical.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O artigo é facultativo antes de pronome possessivo feminino que acompanha um substantivo. Com artigo, há crase ("à sua proposta"); sem ele, resta só a preposição ("a sua proposta"). As duas formas são corretas.',
    tip: 'Possessivo feminino no singular, acompanhado de substantivo: crase facultativa.',
  },
  {
    id: 'por-preferir',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Regência verbal',
    timeLimit: 75,
    question: 'Assinale a alternativa correta segundo a norma-padrão.',
    options: choices(
      'Prefiro mais estudar de manhã do que estudar à noite.',
      'Prefiro estudar de manhã do que estudar à noite.',
      'Prefiro estudar de manhã à estudar à noite.',
      'Prefiro mais estudar de manhã a estudar à noite.',
      'Prefiro estudar de manhã a estudar à noite.',
    ),
    answer: 'E',
    explanation:
      'A construção é "preferir uma coisa a outra", sem "do que" (A e B) e sem "mais" (A e D). Em C há crase antes de verbo, o que não ocorre.',
    tip: 'Preferir X a Y. A ideia de "mais" já está no verbo.',
  },
  {
    id: 'por-crase-dias',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Crase',
    timeLimit: 50,
    question:
      'Julgue o item: está correto o emprego do acento grave em "O atendimento ao público ocorre de segunda à sexta-feira".',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Em "de segunda a sexta-feira", o primeiro termo traz só a preposição "de", sem artigo. Por paralelismo, o segundo traz só a preposição "a", sem crase.',
    tip: 'De... a: sem crase. Da... à: com crase, como em "da segunda à quinta aula".',
  },
  {
    id: 'por-faz-anos',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Concordância verbal',
    timeLimit: 45,
    question:
      'Julgue o item: está correta a concordância verbal em "Fazem dois anos que o edital foi publicado".',
    options: trueFalse,
    answer: 'E',
    explanation:
      '"Fazer", quando indica tempo decorrido, é impessoal e fica no singular: "Faz dois anos".',
    tip: 'Tempo decorrido: faz um ano, faz dez anos.',
  },
  {
    id: 'por-haver',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Concordância verbal',
    timeLimit: 70,
    question:
      'Assinale a alternativa em que a concordância do verbo "haver" está correta.',
    options: choices(
      'Houve muitos recursos contra o gabarito.',
      'Houveram muitos recursos contra o gabarito.',
      'Haviam muitos candidatos na fila de espera.',
      'Devem haver novas vagas no próximo ano.',
      'Podem haver mudanças no cronograma.',
    ),
    answer: 'A',
    explanation:
      'No sentido de existir ou ocorrer, "haver" é impessoal e fica no singular (B e C). O verbo auxiliar também não vai para o plural: "deve haver" e "pode haver" (D e E).',
    tip: 'Haver com sentido de existir não tem sujeito, então não tem plural.',
  },
  {
    id: 'por-vendem-se',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Voz passiva sintética',
    timeLimit: 60,
    question:
      'Julgue o item: em "Vendem-se apostilas usadas", o verbo está no plural porque concorda com o sujeito "apostilas usadas".',
    options: trueFalse,
    answer: 'C',
    explanation:
      '"Vender" é transitivo direto, e o "se" é partícula apassivadora. A frase equivale a "Apostilas usadas são vendidas".',
    tip: 'Se der para passar para "são vendidas", o verbo concorda com o sujeito.',
  },
  {
    id: 'por-trata-se',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Concordância verbal',
    timeLimit: 75,
    question:
      'Assinale a alternativa em que a concordância verbal segue a norma-padrão.',
    options: choices(
      'Precisam-se de revisores experientes.',
      'Aluga-se salas comerciais no centro.',
      'Trata-se de questões complexas.',
      'Tratam-se de questões complexas.',
      'Necessitam-se de voluntários.',
    ),
    answer: 'C',
    explanation:
      'Verbo com preposição seguido de "se" indeterminador fica no singular, o que elimina A, D e E. Em B, "salas" é o sujeito, e o correto é "Alugam-se salas".',
    tip: 'Depois do "se" veio preposição? O verbo fica no singular.',
  },
  {
    id: 'por-virgula-sujeito',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Pontuação',
    timeLimit: 50,
    question:
      'Julgue o item: está correto o emprego da vírgula em "Os candidatos aprovados na primeira fase, farão a prova discursiva".',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A vírgula separa o sujeito ("Os candidatos aprovados na primeira fase") do seu verbo ("farão"), o que a norma-padrão não admite.',
    tip: 'Sujeito longo dá vontade de pausar, mas não autoriza vírgula antes do verbo.',
  },
  {
    id: 'por-explicativa',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Pontuação e sentido',
    timeLimit: 80,
    question:
      'Em "Os servidores, que fizeram o curso, receberão certificado", as vírgulas indicam que:',
    options: choices(
      'apenas parte dos servidores fez o curso.',
      'nenhum dos servidores concluiu o curso.',
      'só alguns servidores receberão certificado.',
      'todos os servidores mencionados fizeram o curso.',
      'os servidores ainda vão fazer o curso.',
    ),
    answer: 'D',
    explanation:
      'Entre vírgulas, a oração é explicativa e vale para todo o grupo. Sem vírgulas, seria restritiva, e só parte dos servidores teria feito o curso (A e C). As opções B e E contrariam "que fizeram".',
    tip: 'Com vírgula, explica (todos). Sem vírgula, restringe (alguns).',
  },
  {
    id: 'por-embora',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Conjunções',
    timeLimit: 65,
    question:
      'Em "Embora tenha estudado pouco, foi aprovado", a palavra "Embora" pode ser substituída, sem mudar o sentido, por:',
    options: choices(
      'Desde que.',
      'Ainda que.',
      'Uma vez que.',
      'Logo que.',
      'Contanto que.',
    ),
    answer: 'B',
    explanation:
      '"Embora" e "ainda que" indicam concessão: um obstáculo que não impede o resultado. "Desde que" e "contanto que" indicam condição (A e E), "uma vez que" indica causa (C) e "logo que", tempo (D).',
    tip: 'Concessão: embora, ainda que, mesmo que, conquanto.',
  },
  {
    id: 'por-que',
    topicId: 'portugues',
    type: 'true_false',
    assunto: 'Ortografia',
    timeLimit: 50,
    question:
      'Julgue o item: está correta a grafia de "por que" em "Não sei por que o recurso foi negado".',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Em pergunta indireta, escreve-se "por que", separado e sem acento. A expressão equivale a "por qual motivo".',
    tip: 'Coube "por qual motivo"? Escreva separado.',
  },
  {
    id: 'por-colocacao',
    topicId: 'portugues',
    type: 'multiple_choice',
    assunto: 'Colocação pronominal',
    timeLimit: 75,
    question:
      'Assinale a alternativa em que a colocação do pronome segue a norma-padrão.',
    options: choices(
      'Me informaram que a prova foi adiada.',
      'Não esqueça-se do documento de identidade.',
      'Nunca viu-se tanta procura pelo cargo.',
      'Quando inscreveu-se, o sistema falhou.',
      'Nunca se viu tanta procura pelo cargo.',
    ),
    answer: 'E',
    explanation:
      'Palavras negativas e conjunções subordinativas atraem o pronome para antes do verbo, o que torna B, C e D incorretas. Em A, a norma-padrão não admite iniciar a frase com pronome oblíquo átono.',
    tip: 'Não, nunca, que, quando e se puxam o pronome para antes do verbo.',
  },

  // Direito Constitucional
  {
    id: 'con-domicilio',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 60,
    question:
      'Julgue o item: segundo a Constituição, uma ordem judicial autoriza a entrada em uma casa às 23 horas, sem consentimento do morador, mesmo sem flagrante, desastre ou necessidade de socorro.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A determinação judicial só permite a entrada sem consentimento durante o dia. À noite, apenas em caso de flagrante delito, desastre ou para prestar socorro.',
    tip: 'Ordem judicial: só de dia. Flagrante, desastre e socorro: a qualquer hora.',
    source: 'CF/88, art. 5º, XI',
  },
  {
    id: 'con-reuniao',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 80,
    question:
      'Um grupo pretende fazer uma reunião pacífica e sem armas em uma praça aberta ao público. Segundo a Constituição, essa reunião:',
    options: choices(
      'independe de autorização, mas exige prévio aviso à autoridade competente.',
      'depende de autorização da autoridade competente, além de prévio aviso.',
      'independe de autorização e dispensa qualquer aviso à autoridade competente.',
      'depende de autorização judicial, por ocorrer em local aberto ao público.',
      'independe de autorização, ainda que frustre outra já convocada para o local.',
    ),
    answer: 'A',
    explanation:
      'O direito de reunião não depende de autorização administrativa (B) nem judicial (D), mas a Constituição exige prévio aviso (C) e que não seja frustrada outra reunião convocada antes para o mesmo local (E).',
    tip: 'Reunião: avisar, sim; pedir autorização, não.',
    source: 'CF/88, art. 5º, XVI',
  },
  {
    id: 'con-remedio',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Remédios constitucionais',
    timeLimit: 75,
    question:
      'Um cidadão teve negado o acesso a informações sobre a sua própria pessoa, guardadas no banco de dados de uma entidade governamental. O remédio constitucional específico para obtê-las é:',
    options: choices(
      'habeas corpus.',
      'mandado de segurança.',
      'habeas data.',
      'mandado de injunção.',
      'ação popular.',
    ),
    answer: 'C',
    explanation:
      'O habeas data assegura o conhecimento de informações sobre a pessoa do impetrante em bancos de dados governamentais ou de caráter público. O habeas corpus protege a locomoção (A); o mandado de segurança é residual (B); a injunção supre falta de norma (D); a ação popular combate ato lesivo ao patrimônio público e a outros bens coletivos (E).',
    tip: 'Informação sobre mim: habeas data. Informação de interesse geral negada: em regra, mandado de segurança.',
    source: 'CF/88, art. 5º, LXVIII a LXXIII',
  },
  {
    id: 'con-racismo',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 45,
    question:
      'Julgue o item: a Constituição prevê que a prática do racismo constitui crime inafiançável e imprescritível.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É o texto do inciso XLII, que também prevê a pena de reclusão, nos termos da lei.',
    tip: 'No art. 5º, são imprescritíveis o racismo e a ação de grupos armados contra a ordem constitucional e o Estado Democrático.',
    source: 'CF/88, art. 5º, XLII e XLIV',
  },
  {
    id: 'con-petreas',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Emendas à Constituição',
    timeLimit: 75,
    question:
      'A Constituição lista matérias que não podem ser abolidas por emenda. Assinale a alternativa que NÃO consta expressamente dessa lista.',
    options: choices(
      'A forma federativa de Estado.',
      'O voto direto, secreto, universal e periódico.',
      'A separação dos Poderes.',
      'A obrigatoriedade do voto.',
      'Os direitos e garantias individuais.',
    ),
    answer: 'D',
    explanation:
      'A lista protege o voto direto, secreto, universal e periódico, mas não menciona a sua obrigatoriedade. As demais alternativas reproduzem os quatro incisos do dispositivo.',
    tip: 'FO-VO-SE-DI: Forma federativa, Voto, Separação dos Poderes e Direitos individuais.',
    source: 'CF/88, art. 60, § 4º',
  },
  {
    id: 'con-tortura',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 50,
    question:
      'Julgue o item: segundo o texto do art. 5º da Constituição, a prática da tortura é crime inafiançável e imprescritível.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O texto trata a tortura, o tráfico, o terrorismo e os crimes hediondos como inafiançáveis e insuscetíveis de graça ou anistia. A palavra "imprescritível" aparece só para o racismo e para a ação de grupos armados.',
    tip: 'Tortura, tráfico, terrorismo e hediondos: sem fiança, graça ou anistia.',
    source: 'CF/88, art. 5º, XLII a XLIV',
  },
  {
    id: 'con-fundamentos',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Princípios fundamentais',
    timeLimit: 70,
    question:
      'Assinale a alternativa que apresenta um dos fundamentos da República Federativa do Brasil.',
    options: choices(
      'A independência nacional.',
      'A construção de uma sociedade justa.',
      'O pluralismo político.',
      'A garantia do desenvolvimento nacional.',
      'A defesa da paz.',
    ),
    answer: 'C',
    explanation:
      'O pluralismo político está entre os fundamentos do art. 1º. As opções B e D são objetivos (art. 3º), e as opções A e E são princípios das relações internacionais (art. 4º).',
    tip: 'Fundamentos, SO-CI-DI-VA-PLU: soberania, cidadania, dignidade, valores sociais do trabalho e da livre iniciativa e pluralismo político.',
    source: 'CF/88, arts. 1º, 3º e 4º',
  },
  {
    id: 'con-objetivos',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Princípios fundamentais',
    timeLimit: 50,
    question:
      'Julgue o item: erradicar a pobreza e a marginalização é um dos objetivos fundamentais da República Federativa do Brasil.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Está no art. 3º, III, junto com a redução das desigualdades sociais e regionais.',
    tip: 'Os objetivos começam com verbo: construir, garantir, erradicar e promover.',
    source: 'CF/88, art. 3º, III',
  },
  {
    id: 'con-associacoes',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 55,
    question:
      'Julgue o item: a Constituição permite que as atividades de uma associação sejam suspensas por decisão administrativa.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A suspensão das atividades e a dissolução compulsória dependem de decisão judicial. Para a dissolução, exige-se ainda o trânsito em julgado.',
    tip: 'Suspender: decisão judicial. Dissolver: decisão judicial transitada em julgado.',
    source: 'CF/88, art. 5º, XIX',
  },
  {
    id: 'con-acao-popular',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Remédios constitucionais',
    timeLimit: 70,
    question:
      'Segundo a Constituição, é parte legítima para propor ação popular:',
    options: choices(
      'qualquer cidadão.',
      'qualquer pessoa jurídica.',
      'somente o Ministério Público.',
      'partido político com representação no Congresso.',
      'associação constituída há pelo menos um ano.',
    ),
    answer: 'A',
    explanation:
      'A ação popular é do cidadão, e por isso pessoa jurídica não pode propô-la (B). As opções D e E lembram a legitimidade para o mandado de segurança coletivo, e a opção C restringe o que a Constituição não restringe.',
    tip: 'Ação popular é do cidadão.',
    source: 'CF/88, art. 5º, LXX e LXXIII',
  },
  {
    id: 'con-pena',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 65,
    question:
      'Julgue o item: a obrigação de reparar o dano pode, nos termos da lei, ser estendida aos sucessores do condenado e contra eles executada, até o limite do valor do patrimônio transferido.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A pena não passa da pessoa do condenado, mas a reparação do dano e o perdimento de bens podem alcançar os sucessores até o valor herdado.',
    tip: 'A pena é pessoal. A dívida vai até o limite da herança.',
    source: 'CF/88, art. 5º, XLV',
  },
  {
    id: 'con-voto',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Direitos políticos',
    timeLimit: 65,
    question:
      'Segundo a Constituição, o voto é facultativo para:',
    options: choices(
      'os maiores de sessenta anos.',
      'os brasileiros naturalizados.',
      'os militares de carreira.',
      'os maiores de vinte e um anos.',
      'os maiores de dezesseis e menores de dezoito anos.',
    ),
    answer: 'E',
    explanation:
      'O voto é facultativo para analfabetos, maiores de setenta anos e maiores de dezesseis e menores de dezoito anos. A opção A troca setenta por sessenta, e as demais não estão entre as exceções.',
    tip: 'Facultativo: 16 e 17 anos, mais de 70 e analfabetos.',
    source: 'CF/88, art. 14, § 1º',
  },
  {
    id: 'con-nato',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Nacionalidade',
    timeLimit: 65,
    question:
      'Assinale a alternativa que apresenta cargo privativo de brasileiro nato.',
    options: choices(
      'Ministro do Superior Tribunal de Justiça.',
      'Ministro do Supremo Tribunal Federal.',
      'Governador de Estado.',
      'Senador da República.',
      'Deputado Federal.',
    ),
    answer: 'B',
    explanation:
      'A lista do art. 12, § 3º, inclui Ministro do STF, mas não do STJ (A) nem Governador (C). Senador e Deputado podem ser naturalizados (D e E): a exigência vale para quem preside as Casas.',
    tip: 'Pense na linha sucessória do Presidente da República, na diplomacia e na defesa.',
    source: 'CF/88, art. 12, § 3º',
  },
  {
    id: 'con-extradicao',
    topicId: 'constitucional',
    type: 'true_false',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 60,
    question:
      'Julgue o item: segundo o art. 5º da Constituição, o brasileiro nato pode ser extraditado se comprovado o seu envolvimento com tráfico ilícito de entorpecentes.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A exceção alcança só o naturalizado: por crime comum praticado antes da naturalização ou por comprovado envolvimento com tráfico, na forma da lei.',
    tip: 'Brasileiro nato não é extraditado.',
    source: 'CF/88, art. 5º, LI',
  },
  {
    id: 'con-peticao',
    topicId: 'constitucional',
    type: 'multiple_choice',
    assunto: 'Direitos e garantias fundamentais',
    timeLimit: 70,
    question:
      'Sobre o direito de petição aos Poderes Públicos, a Constituição estabelece que ele:',
    options: choices(
      'só pode ser exercido por meio de advogado.',
      'é exclusivo dos brasileiros natos.',
      'depende do pagamento prévio de taxa.',
      'é assegurado independentemente do pagamento de taxas.',
      'só cabe contra atos do Poder Judiciário.',
    ),
    answer: 'D',
    explanation:
      'O direito é assegurado a todos, sem taxa (C), para defender direitos ou contestar ilegalidade ou abuso de poder. O texto não exige advogado (A), não limita aos natos (B) nem a um dos Poderes (E).',
    tip: 'Petição e certidão: a todos, sem taxa.',
    source: 'CF/88, art. 5º, XXXIV',
  },

  // Raciocínio Lógico
  {
    id: 'rlm-negacao-condicional',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Negação de proposições',
    timeLimit: 80,
    question: 'A negação lógica de "Se Ana estuda, então Ana é aprovada" é:',
    options: choices(
      'Se Ana não estuda, então Ana não é aprovada.',
      'Ana estuda e não é aprovada.',
      'Ana não estuda ou é aprovada.',
      'Se Ana não é aprovada, então Ana não estuda.',
      'Ana não estuda e não é aprovada.',
    ),
    answer: 'B',
    explanation:
      'A condicional só é falsa quando a primeira parte é verdadeira e a segunda é falsa, e a negação descreve esse caso. As opções C e D são equivalentes à frase original. A opção A é a inversa, e a E nega as duas partes.',
    tip: 'Regra do MANÉ: MAntém a primeira E NEga a segunda.',
  },
  {
    id: 'rlm-contrapositiva',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Equivalência lógica',
    timeLimit: 65,
    question:
      'Julgue o item: "Se chove, então a prova é adiada" equivale logicamente a "Se a prova não é adiada, então não chove".',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a contrapositiva: as duas partes são invertidas e negadas. Ela tem sempre o mesmo valor lógico da condicional original.',
    tip: 'Inverte e nega as duas partes: P → Q equivale a ~Q → ~P.',
  },
  {
    id: 'rlm-negacao-todos',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Negação de quantificadores',
    timeLimit: 75,
    question: 'A negação lógica de "Todos os candidatos trouxeram documento" é:',
    options: choices(
      'Nenhum candidato trouxe documento.',
      'Todos os candidatos deixaram de trazer documento.',
      'Pelo menos um candidato trouxe documento.',
      'Nenhum candidato deixou de trazer documento.',
      'Pelo menos um candidato não trouxe documento.',
    ),
    answer: 'E',
    explanation:
      'Para "todos" ser falso, basta uma exceção. As opções A e B exageram, porque afirmam que ninguém trouxe. A opção C não contradiz a frase, e a D diz o mesmo que ela.',
    tip: 'A negação de "todo A é B" é "algum A não é B".',
  },
  {
    id: 'rlm-morgan',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Negação de proposições',
    timeLimit: 65,
    question:
      'Julgue o item: a negação de "Paulo é analista ou Rita é técnica" é "Paulo não é analista ou Rita não é técnica".',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Ao negar um "ou", negam-se as duas partes e o conectivo passa a ser "e": "Paulo não é analista e Rita não é técnica".',
    tip: 'Leis de De Morgan: negue as partes e troque "ou" por "e", e vice-versa.',
  },
  {
    id: 'rlm-sequencia',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Sequências numéricas',
    timeLimit: 90,
    question:
      'Na sequência 3, 6, 11, 18, 27, ..., as diferenças entre termos vizinhos seguem um padrão. O próximo termo é:',
    options: choices('36.', '37.', '38.', '39.', '40.'),
    answer: 'C',
    explanation:
      'As diferenças são 3, 5, 7 e 9, os ímpares em ordem. A próxima é 11, e 27 + 11 = 38. Quem repete a última diferença, 9, chega a 36.',
    tip: 'Quando a sequência não for óbvia, escreva as diferenças entre os termos.',
  },
  {
    id: 'rlm-condicional-falsa',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Tabela-verdade',
    timeLimit: 60,
    question:
      'Julgue o item: se a proposição P é falsa, então a condicional "Se P, então Q" é verdadeira, seja qual for o valor lógico de Q.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A condicional só é falsa em um caso: primeira parte verdadeira e segunda falsa. Com P falsa, esse caso não ocorre.',
    tip: 'Vera Fischer é Falsa: V → F dá F. Todo o resto é verdadeiro.',
  },
  {
    id: 'rlm-negacao-e',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Negação de proposições',
    timeLimit: 75,
    question:
      'A negação lógica de "Carlos é técnico e Lia é analista" é:',
    options: choices(
      'Carlos não é técnico e Lia não é analista.',
      'Carlos não é técnico e Lia é analista.',
      'Se Carlos é técnico, então Lia é analista.',
      'Carlos não é técnico ou Lia não é analista.',
      'Carlos é técnico ou Lia é analista.',
    ),
    answer: 'D',
    explanation:
      'Para negar um "e", negam-se as duas partes e troca-se o conectivo por "ou". A opção A mantém o "e", a B nega só uma parte, e as opções C e E não negam a frase.',
    tip: 'O "e" já é falso se uma parte falhar. Por isso a negação usa "ou".',
  },
  {
    id: 'rlm-ou',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Tabela-verdade',
    timeLimit: 50,
    question:
      'Julgue o item: a disjunção inclusiva "P ou Q" só é falsa quando P e Q são falsas.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Basta uma parte verdadeira para o "ou" inclusivo ser verdadeiro.',
    tip: '"Ou": uma verdade basta. "E": uma falsidade derruba.',
  },
  {
    id: 'rlm-equivalencia-ou',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Equivalência lógica',
    timeLimit: 80,
    question:
      'A proposição "Se estudo, então passo" equivale logicamente a:',
    options: choices(
      'Não estudo ou passo.',
      'Estudo e passo.',
      'Estudo ou não passo.',
      'Se passo, então estudo.',
      'Se não estudo, então não passo.',
    ),
    answer: 'A',
    explanation:
      'A condicional equivale a negar a primeira parte, usar "ou" e manter a segunda. A opção D é a recíproca e a E é a inversa; nenhuma das duas equivale à original. As opções B e C têm outra tabela-verdade.',
    tip: 'Regra do NEYMAR: NEga a primeira OU MAntém a segunda.',
  },
  {
    id: 'rlm-argumento',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Lógica de argumentação',
    timeLimit: 65,
    question:
      'Julgue o item: é válido o argumento "Todo auditor é concursado. Bia é concursada. Logo, Bia é auditora".',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Todo auditor é concursado, mas pode haver concursados em outros cargos. As premissas não garantem que Bia seja auditora.',
    tip: 'Desenhe os conjuntos: auditores ficam dentro de concursados, e Bia pode estar fora de auditores.',
  },
  {
    id: 'rlm-tollens',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Lógica de argumentação',
    timeLimit: 75,
    question:
      'Se o sistema cai, então o prazo é prorrogado. O prazo não foi prorrogado. Logo, conclui-se que:',
    options: choices(
      'o sistema caiu.',
      'o sistema não caiu.',
      'o prazo ainda será prorrogado.',
      'o sistema caiu, mas voltou a tempo.',
      'nada se pode afirmar sobre o sistema.',
    ),
    answer: 'B',
    explanation:
      'Se o sistema tivesse caído, o prazo teria sido prorrogado. Como isso não ocorreu, o sistema não caiu. As opções A e D contradizem as premissas, a C não decorre delas, e a E ignora a conclusão possível.',
    tip: 'Negou a consequência? Negue a condição.',
  },
  {
    id: 'rlm-desconto',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Porcentagem',
    timeLimit: 75,
    question:
      'Uma taxa de inscrição de R$ 80,00 tem desconto de 15%. O valor a pagar é:',
    options: choices(
      'R$ 65,00.',
      'R$ 66,00.',
      'R$ 68,00.',
      'R$ 70,00.',
      'R$ 72,00.',
    ),
    answer: 'C',
    explanation:
      '15% de 80 é 12, e 80 - 12 = 68. Quem subtrai 15 reais em vez de 15% chega a R$ 65,00.',
    tip: 'Calcule 10% (8) e some a metade (4): 15% são 12.',
  },
  {
    id: 'rlm-aumentos',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Porcentagem',
    timeLimit: 60,
    question:
      'Julgue o item: dois aumentos sucessivos de 10% equivalem a um único aumento de 20%.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O segundo aumento incide sobre um valor já aumentado: 1,10 x 1,10 = 1,21. O aumento total é de 21%.',
    tip: 'Em aumentos sucessivos, multiplique os fatores; não some as taxas.',
  },
  {
    id: 'rlm-comissao',
    topicId: 'raciocinio',
    type: 'multiple_choice',
    assunto: 'Análise combinatória',
    timeLimit: 90,
    question:
      'De um grupo de 6 servidores, será formada uma comissão de 3 membros, sem distinção de funções. O número de comissões possíveis é:',
    options: choices(
      '15.',
      '18.',
      '30.',
      '120.',
      '20.',
    ),
    answer: 'E',
    explanation:
      'A ordem não importa, então é combinação: (6 x 5 x 4) / (3 x 2 x 1) = 20. Quem esquece de dividir pela ordem chega a 120.',
    tip: 'A ordem muda o resultado? Arranjo. Não muda? Combinação.',
  },
  {
    id: 'rlm-dado',
    topicId: 'raciocinio',
    type: 'true_false',
    assunto: 'Probabilidade',
    timeLimit: 55,
    question:
      'Julgue o item: no lançamento de um dado comum e honesto de seis faces, a probabilidade de sair um número maior que 4 é de 1/3.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Os casos favoráveis são 5 e 6: 2 em 6, ou 1/3.',
    tip: '"Maior que 4" não inclui o 4.',
  },

  // Direito Administrativo
  {
    id: 'adm-anulacao',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Atos administrativos',
    timeLimit: 80,
    question:
      'Um órgão federal constata que um ato seu tem vício de legalidade insanável. Segundo a Lei nº 9.784/1999, a Administração, dentro do prazo legal, deve:',
    options: choices(
      'anular o próprio ato em razão da ilegalidade.',
      'revogar o ato por conveniência e oportunidade.',
      'aguardar decisão judicial que reconheça o vício.',
      'convalidar o ato, para preservar os seus efeitos.',
      'manter o ato até que o destinatário recorra.',
    ),
    answer: 'A',
    explanation:
      'Ato ilegal é anulado pela própria Administração, sem precisar do Judiciário (C) nem de recurso (E). A revogação atinge ato válido que deixou de ser conveniente (B), e a convalidação só alcança defeito sanável (D).',
    tip: 'Ilegal: anula. Válido, mas inconveniente: revoga. Defeito sanável: pode convalidar.',
    source: 'Lei nº 9.784/1999, arts. 53 e 55',
  },
  {
    id: 'adm-decadencia',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Processo administrativo federal',
    timeLimit: 65,
    question:
      'Julgue o item: o direito da Administração de anular atos com efeitos favoráveis aos destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a regra do art. 54, que protege a segurança jurídica de quem recebeu o benefício de boa-fé.',
    tip: 'Cinco anos para anular ato favorável. Com má-fé comprovada, esse prazo não protege o destinatário.',
    source: 'Lei nº 9.784/1999, art. 54',
  },
  {
    id: 'adm-posse',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Servidores públicos federais',
    timeLimit: 75,
    question:
      'Segundo a Lei nº 8.112/1990, em regra, os prazos para a posse, contado da publicação do ato de provimento, e para o exercício, contado da posse, são, respectivamente, de:',
    options: choices(
      '15 dias e 30 dias.',
      '30 dias e 15 dias.',
      '30 dias e 30 dias.',
      '15 dias e 15 dias.',
      '60 dias e 30 dias.',
    ),
    answer: 'B',
    explanation:
      'A posse ocorre em até 30 dias da publicação do ato de provimento, e o servidor empossado tem 15 dias para entrar em exercício. A opção A inverte os prazos, e as demais trazem números que a lei não prevê para essa sequência.',
    tip: 'Primeiro o prazo maior (posse, 30), depois o menor (exercício, 15).',
    source: 'Lei nº 8.112/1990, arts. 13, § 1º, e 15, § 1º',
  },
  {
    id: 'adm-estabilidade',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Servidores públicos',
    timeLimit: 55,
    question:
      'Julgue o item: segundo a Constituição, são estáveis após dois anos de efetivo exercício os servidores nomeados para cargo efetivo em virtude de concurso público.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O prazo é de três anos de efetivo exercício, conforme a redação dada pela Emenda Constitucional nº 19/1998.',
    tip: 'Estabilidade: três anos. Dois anos é o prazo máximo inicial de validade do concurso.',
    source: 'CF/88, arts. 37, III, e 41',
  },
  {
    id: 'adm-delegacao',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Processo administrativo federal',
    timeLimit: 75,
    question:
      'Considere atividades que não são de competência exclusiva de um órgão federal. Segundo a Lei nº 9.784/1999, NÃO pode ser objeto de delegação:',
    options: choices(
      'a emissão de certidões de rotina.',
      'a condução de reuniões internas.',
      'a assinatura de ofícios de encaminhamento.',
      'a decisão de recursos administrativos.',
      'a organização da escala de atendimento.',
    ),
    answer: 'D',
    explanation:
      'A lei proíbe delegar atos normativos, a decisão de recursos administrativos e as matérias de competência exclusiva. As demais opções são tarefas de rotina, fora dessas três proibições.',
    tip: 'CENORA: Competência Exclusiva, atos NOrmativos e Recursos Administrativos não se delegam.',
    source: 'Lei nº 9.784/1999, art. 13',
  },
  {
    id: 'adm-responsabilidade',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Responsabilidade civil do Estado',
    timeLimit: 65,
    question:
      'Julgue o item: as pessoas jurídicas de direito privado prestadoras de serviços públicos respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A Constituição estende a elas a regra aplicada às pessoas jurídicas de direito público. Fica assegurado o direito de regresso contra o agente nos casos de dolo ou culpa.',
    tip: 'O que importa é prestar serviço público, e não ser empresa pública ou privada.',
    source: 'CF/88, art. 37, § 6º',
  },
  {
    id: 'adm-impessoalidade',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Princípios da Administração',
    timeLimit: 75,
    question:
      'Um gestor põe seu nome e sua foto na publicidade oficial de uma obra para se promover. A conduta viola de forma direta o princípio da:',
    options: choices(
      'eficiência.',
      'continuidade.',
      'autotutela.',
      'especialidade.',
      'impessoalidade.',
    ),
    answer: 'E',
    explanation:
      'A Constituição proíbe que a publicidade oficial traga nomes, símbolos ou imagens que caracterizem promoção pessoal. Os demais princípios tratam de resultado, prestação sem interrupção, revisão dos próprios atos e finalidade das entidades.',
    tip: 'A obra é da Administração, e não do gestor.',
    source: 'CF/88, art. 37, caput e § 1º',
  },
  {
    id: 'adm-recurso',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Processo administrativo federal',
    timeLimit: 60,
    question:
      'Julgue o item: segundo a Lei nº 9.784/1999, salvo disposição legal específica, o prazo para interpor recurso administrativo é de dez dias, contado da ciência ou da divulgação oficial da decisão.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É o que diz o art. 59.',
    tip: 'Dez dias para recorrer. Em regra, até trinta para decidir o recurso.',
    source: 'Lei nº 9.784/1999, art. 59',
  },
  {
    id: 'adm-decisao',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Processo administrativo federal',
    timeLimit: 65,
    question:
      'Julgue o item: segundo a Lei nº 9.784/1999, concluída a instrução do processo, a Administração tem prazo improrrogável de trinta dias para decidir.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O prazo é de até trinta dias, mas pode ser prorrogado por igual período, com motivação expressa.',
    tip: '30 + 30, com motivação expressa.',
    source: 'Lei nº 9.784/1999, art. 49',
  },
  {
    id: 'adm-reintegracao',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Provimento de cargos',
    timeLimit: 75,
    question:
      'Um servidor federal estável foi demitido, e a demissão foi invalidada por decisão judicial. Seu retorno ao cargo, com ressarcimento das vantagens, chama-se:',
    options: choices(
      'reversão.',
      'reintegração.',
      'recondução.',
      'readaptação.',
      'aproveitamento.',
    ),
    answer: 'B',
    explanation:
      'Reintegração é a volta de quem teve a demissão invalidada. Reversão é a volta do aposentado (A); recondução, a volta ao cargo anterior (C); readaptação, a mudança por limitação de saúde (D); aproveitamento, a volta de quem estava em disponibilidade (E).',
    tip: 'Reintegração repara demissão ilegal.',
    source: 'Lei nº 8.112/1990, arts. 24, 25, 28 e 29',
  },
  {
    id: 'adm-remocao',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Servidores públicos federais',
    timeLimit: 70,
    question:
      'O deslocamento do servidor federal, a pedido ou de ofício, no âmbito do mesmo quadro, com ou sem mudança de sede, chama-se:',
    options: choices(
      'redistribuição.',
      'readaptação.',
      'substituição.',
      'remoção.',
      'recondução.',
    ),
    answer: 'D',
    explanation:
      'É a definição de remoção. Na redistribuição (A), quem se desloca é o cargo. As demais tratam de limitação de saúde (B), ocupação temporária de função (C) e retorno ao cargo anterior (E).',
    tip: 'Remoção move o servidor. Redistribuição move o cargo.',
    source: 'Lei nº 8.112/1990, art. 36',
  },
  {
    id: 'adm-suspensao',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Regime disciplinar',
    timeLimit: 50,
    question:
      'Julgue o item: segundo a Lei nº 8.112/1990, a penalidade de suspensão não pode exceder noventa dias.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É o limite do art. 130. A suspensão cabe na reincidência de faltas punidas com advertência e em outras proibições que não levem à demissão.',
    tip: 'Suspensão: no máximo 90 dias.',
    source: 'Lei nº 8.112/1990, art. 130',
  },
  {
    id: 'adm-acumulacao',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Acumulação de cargos',
    timeLimit: 75,
    question:
      'Havendo compatibilidade de horários e respeitado o teto remuneratório, a Constituição permite acumular:',
    options: choices(
      'dois cargos de professor.',
      'dois cargos de analista administrativo.',
      'um cargo de técnico e um de analista administrativo.',
      'três cargos de professor.',
      'dois cargos de auditor fiscal.',
    ),
    answer: 'A',
    explanation:
      'A regra é a proibição, e dois cargos de professor são uma das exceções. O texto não admite três cargos (D) nem as combinações administrativas e fiscais das demais opções.',
    tip: 'Exceções: magistério e profissionais de saúde com profissão regulamentada, sempre no limite de dois cargos.',
    source: 'CF/88, art. 37, XVI',
  },
  {
    id: 'adm-perda-cargo',
    topicId: 'administrativo',
    type: 'true_false',
    assunto: 'Servidores públicos',
    timeLimit: 60,
    question:
      'Julgue o item: segundo o art. 41 da Constituição, o servidor estável só pode perder o cargo em virtude de sentença judicial transitada em julgado.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O artigo também prevê a perda por processo administrativo, com ampla defesa, e por avaliação periódica de desempenho, na forma de lei complementar e com ampla defesa.',
    tip: 'Sentença transitada, processo administrativo e avaliação de desempenho.',
    source: 'CF/88, art. 41, § 1º',
  },
  {
    id: 'adm-improbidade',
    topicId: 'administrativo',
    type: 'multiple_choice',
    assunto: 'Improbidade administrativa',
    timeLimit: 75,
    question:
      'Assinale a alternativa que NÃO apresenta consequência dos atos de improbidade prevista no art. 37, § 4º, da Constituição.',
    options: choices(
      'A suspensão dos direitos políticos.',
      'A perda da função pública.',
      'A cassação dos direitos políticos.',
      'A indisponibilidade dos bens.',
      'O ressarcimento ao erário.',
    ),
    answer: 'C',
    explanation:
      'O texto fala em suspensão, e não em cassação, dos direitos políticos. As demais alternativas reproduzem o dispositivo.',
    tip: 'PARIS: Perda da função, Ação penal cabível, Ressarcimento, Indisponibilidade dos bens e Suspensão dos direitos políticos.',
    source: 'CF/88, art. 37, § 4º',
  },

  // Direito Penal e Processual Penal
  {
    id: 'pen-tempo',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Aplicação da lei penal',
    timeLimit: 50,
    question:
      'Julgue o item: considera-se praticado o crime no momento em que ocorre o resultado, ainda que a ação tenha sido anterior.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O Código Penal adota a teoria da atividade: vale o momento da ação ou omissão, mesmo que o resultado ocorra depois.',
    tip: 'LUTA: Lugar, Ubiquidade; Tempo, Atividade.',
    source: 'Código Penal, art. 4º',
  },
  {
    id: 'pen-lei-favoravel',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Aplicação da lei penal',
    timeLimit: 60,
    question:
      'Julgue o item: a lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que já decididos por sentença condenatória transitada em julgado.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a retroatividade da lei mais benéfica, que alcança inclusive condenações definitivas.',
    tip: 'Lei penal só volta no tempo para beneficiar.',
    source: 'Código Penal, art. 2º, parágrafo único',
  },
  {
    id: 'pen-lugar',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Aplicação da lei penal',
    timeLimit: 60,
    question:
      'Julgue o item: o crime é considerado praticado tanto no lugar da ação ou omissão quanto no lugar em que se produziu ou deveria produzir-se o resultado.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Para o lugar do crime, o Código Penal adota a teoria da ubiquidade, que reúne o local da conduta e o do resultado.',
    tip: 'LUTA: Lugar, Ubiquidade; Tempo, Atividade.',
    source: 'Código Penal, art. 6º',
  },
  {
    id: 'pen-desistencia',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Teoria do crime',
    timeLimit: 65,
    question:
      'Julgue o item: o agente que, voluntariamente, desiste de prosseguir na execução responde pela tentativa do crime que pretendia cometer.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Na desistência voluntária, o agente responde só pelos atos já praticados. Na tentativa, o crime não se consuma por circunstâncias alheias à sua vontade.',
    tip: 'Podia continuar e não quis: desistência. Queria continuar e não pôde: tentativa.',
    source: 'Código Penal, arts. 14, II, e 15',
  },
  {
    id: 'pen-arrependimento',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Teoria do crime',
    timeLimit: 70,
    question:
      'Julgue o item: quem comete roubo com grave ameaça e devolve o bem antes do recebimento da denúncia tem direito à redução de pena do arrependimento posterior.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O arrependimento posterior só vale para crimes cometidos sem violência ou grave ameaça à pessoa, o que exclui o roubo descrito.',
    tip: 'Arrependimento posterior: sem violência, com reparação e até o recebimento da denúncia ou queixa.',
    source: 'Código Penal, art. 16',
  },
  {
    id: 'pen-legitima-defesa',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Teoria do crime',
    timeLimit: 55,
    question:
      'Julgue o item: a legítima defesa pode ser exercida contra agressão injusta que ainda não começou, mas é iminente.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A lei admite a defesa contra agressão atual ou iminente, desde que injusta e repelida com uso moderado dos meios necessários.',
    tip: 'Atual ou iminente. Agressão passada ou futura não autoriza legítima defesa.',
    source: 'Código Penal, art. 25',
  },
  {
    id: 'pen-roubo',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Crimes contra o patrimônio',
    timeLimit: 50,
    question:
      'Julgue o item: subtrair o celular da vítima mediante grave ameaça configura o crime de furto.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A subtração mediante violência ou grave ameaça à pessoa é roubo. No furto, a coisa é subtraída sem esses meios.',
    tip: 'Subtração simples: furto. Com violência ou grave ameaça: roubo.',
    source: 'Código Penal, arts. 155 e 157',
  },
  {
    id: 'pen-peculato',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Crimes contra a Administração',
    timeLimit: 60,
    question:
      'Julgue o item: comete peculato o funcionário público que se apropria de bem particular do qual tem a posse em razão do cargo.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O peculato alcança dinheiro, valor ou outro bem móvel, público ou particular, de que o funcionário tem a posse em razão do cargo.',
    tip: 'O bem pode ser particular. O que importa é a posse em razão do cargo.',
    source: 'Código Penal, art. 312',
  },
  {
    id: 'pen-concussao',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Crimes contra a Administração',
    timeLimit: 60,
    question:
      'Julgue o item: o funcionário público que exige vantagem indevida em razão da função comete o crime de corrupção passiva.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Exigir vantagem indevida é concussão. Na corrupção passiva, os verbos são solicitar, receber ou aceitar promessa.',
    tip: 'Exigir: concussão. Solicitar, receber ou aceitar promessa: corrupção passiva.',
    source: 'Código Penal, arts. 316 e 317',
  },
  {
    id: 'pen-prevaricacao',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Crimes contra a Administração',
    timeLimit: 60,
    question:
      'Julgue o item: comete prevaricação o funcionário público que retarda, indevidamente, ato de ofício para satisfazer sentimento pessoal.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A prevaricação exige a finalidade de satisfazer interesse ou sentimento pessoal, sem vantagem indevida negociada com terceiro.',
    tip: 'Viu "interesse ou sentimento pessoal"? Pense em prevaricação.',
    source: 'Código Penal, art. 319',
  },
  {
    id: 'pen-funcionario',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Crimes contra a Administração',
    timeLimit: 60,
    question:
      'Julgue o item: para efeitos penais, considera-se funcionário público quem exerce função pública de forma transitória e sem remuneração.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O conceito penal é amplo: abrange quem exerce cargo, emprego ou função pública, ainda que transitoriamente ou sem remuneração.',
    tip: 'No Direito Penal, funcionário público não depende de concurso nem de salário.',
    source: 'Código Penal, art. 327',
  },
  {
    id: 'pen-arquivamento',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Inquérito policial',
    timeLimit: 45,
    question:
      'Julgue o item: a autoridade policial pode mandar arquivar os autos do inquérito quando não houver indícios de autoria.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O Código de Processo Penal proíbe que a autoridade policial mande arquivar autos de inquérito, qualquer que seja o motivo.',
    tip: 'Delegado conclui e relata; não arquiva.',
    source: 'Código de Processo Penal, art. 17',
  },
  {
    id: 'pen-prazo-inquerito',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Inquérito policial',
    timeLimit: 65,
    question:
      'Julgue o item: pela regra geral do Código de Processo Penal, o inquérito deve terminar em 10 dias, se o indiciado estiver preso, e em 30 dias, se estiver solto.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a regra geral do art. 10. Leis especiais podem fixar outros prazos.',
    tip: 'Regra geral do CPP: preso, 10; solto, 30.',
    source: 'Código de Processo Penal, art. 10',
  },
  {
    id: 'pen-corpo-delito',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Prova',
    timeLimit: 55,
    question:
      'Julgue o item: quando a infração deixa vestígios, a confissão do acusado pode suprir o exame de corpo de delito.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Havendo vestígios, o exame de corpo de delito, direto ou indireto, é indispensável, e a confissão não pode supri-lo.',
    tip: 'Deixou vestígio, precisa de exame. Confissão não substitui.',
    source: 'Código de Processo Penal, art. 158',
  },
  {
    id: 'pen-flagrante',
    topicId: 'penal',
    type: 'true_false',
    assunto: 'Prisão em flagrante',
    timeLimit: 55,
    question:
      'Julgue o item: qualquer pessoa do povo tem o dever de prender quem for encontrado em flagrante delito.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Qualquer do povo poderá prender, ou seja, é uma faculdade. O dever é das autoridades policiais e de seus agentes.',
    tip: 'Povo pode. Polícia deve.',
    source: 'Código de Processo Penal, art. 301',
  },

  // Informática
  {
    id: 'inf-phishing',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Segurança da informação',
    timeLimit: 50,
    question:
      'Julgue o item: o phishing é uma fraude que tenta enganar a vítima, em geral por mensagens falsas, para obter dados como senhas e números de cartão.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O golpe se passa por uma pessoa ou empresa confiável para levar a vítima a entregar informações ou acessar páginas falsas.',
    tip: 'Phishing lembra pescaria: a mensagem falsa é a isca.',
  },
  {
    id: 'inf-ransomware',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Segurança da informação',
    timeLimit: 50,
    question:
      'Julgue o item: a principal característica do ransomware é exibir propagandas não solicitadas ao usuário.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O ransomware bloqueia o acesso aos dados, em geral por criptografia, e exige um pagamento. Exibir propaganda é típico do adware.',
    tip: 'Ransom, em inglês, é resgate.',
  },
  {
    id: 'inf-worm',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Segurança da informação',
    timeLimit: 60,
    question:
      'Julgue o item: para se propagar, o worm depende de se anexar a um arquivo hospedeiro que seja executado pelo usuário.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O worm se propaga sozinho pela rede, explorando falhas ou enviando cópias de si mesmo. Quem precisa de arquivo hospedeiro é o vírus.',
    tip: 'Vírus precisa de hospedeiro. Worm anda sozinho.',
  },
  {
    id: 'inf-firewall',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Segurança da informação',
    timeLimit: 50,
    question:
      'Julgue o item: o firewall controla o tráfego de rede, permitindo ou bloqueando conexões de acordo com regras definidas.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a função do firewall, que pode ser um programa ou um equipamento. Ele não substitui o antivírus.',
    tip: 'Firewall é o porteiro da rede.',
  },
  {
    id: 'inf-mfa',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Segurança da informação',
    timeLimit: 60,
    question:
      'Julgue o item: exigir uma senha e, em seguida, um PIN memorizado pelo usuário combina dois fatores de autenticação de categorias diferentes.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Senha e PIN memorizado são da mesma categoria: algo que o usuário sabe. A autenticação multifator combina categorias distintas.',
    tip: 'Algo que você sabe, algo que você tem e algo que você é.',
  },
  {
    id: 'inf-ip',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Redes de computadores',
    timeLimit: 45,
    question:
      'Julgue o item: um endereço IPv4 tem 32 bits, e um endereço IPv6 tem 128 bits.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O aumento de 32 para 128 bits ampliou a quantidade de endereços disponíveis.',
    tip: 'IPv4: 4 blocos de 8 bits. IPv6: 8 blocos de 16 bits.',
  },
  {
    id: 'inf-intranet',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Internet e intranet',
    timeLimit: 50,
    question:
      'Julgue o item: a intranet é uma rede de acesso restrito a uma organização e pode usar os mesmos protocolos da Internet.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A diferença principal é o público que acessa, e não a tecnologia: a intranet também usa a pilha TCP/IP.',
    tip: 'Mesma tecnologia, acesso restrito.',
  },
  {
    id: 'inf-https',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Internet e intranet',
    timeLimit: 60,
    question:
      'Julgue o item: o uso de HTTPS em um site garante que a empresa responsável por ele é idônea.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O HTTPS protege a comunicação por criptografia e autentica o domínio. Um site fraudulento também pode usar HTTPS.',
    tip: 'HTTPS protege o caminho, e não atesta a honestidade do destino.',
  },
  {
    id: 'inf-saas',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Computação em nuvem',
    timeLimit: 60,
    question:
      'Julgue o item: no modelo SaaS, cabe ao cliente administrar o sistema operacional e os servidores em que a aplicação é executada.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'No SaaS, o provedor cuida da infraestrutura e da aplicação, e o cliente só usa o software. Administrar o sistema operacional é típico do IaaS.',
    tip: 'SaaS: uso pronto. PaaS: desenvolvo. IaaS: administro a máquina.',
  },
  {
    id: 'inf-soma',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Planilhas eletrônicas',
    timeLimit: 45,
    question:
      'Julgue o item: no Excel, a fórmula =SOMA(A1:A3) soma os valores das células A1, A2 e A3.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Os dois-pontos indicam um intervalo contínuo, da primeira à última célula. Com ponto e vírgula, seriam somadas só A1 e A3.',
    tip: 'Dois-pontos: até. Ponto e vírgula: e.',
  },
  {
    id: 'inf-referencia',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Planilhas eletrônicas',
    timeLimit: 55,
    question:
      'Julgue o item: no Excel, ao copiar para outra célula uma fórmula com a referência $A$1, essa referência é ajustada à nova posição.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O cifrão fixa a coluna e a linha. Por ser absoluta, a referência $A$1 continua igual na cópia.',
    tip: 'O cifrão tranca o que vem logo depois dele.',
  },
  {
    id: 'inf-chave',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Banco de dados',
    timeLimit: 50,
    question:
      'Julgue o item: em um banco de dados relacional, a chave primária de uma tabela pode ter valores repetidos.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A chave primária identifica cada registro de forma única. Por isso, não admite valores repetidos nem nulos.',
    tip: 'Chave primária é como o CPF do registro.',
  },
  {
    id: 'inf-select',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Banco de dados',
    timeLimit: 40,
    question:
      'Julgue o item: na linguagem SQL, o comando SELECT é usado para consultar dados.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'SELECT recupera dados. Para incluir, alterar e excluir registros, usam-se INSERT, UPDATE e DELETE.',
    tip: 'SELECT só consulta.',
  },
  {
    id: 'inf-nao-estruturados',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Banco de dados',
    timeLimit: 45,
    question:
      'Julgue o item: vídeos e gravações de áudio são exemplos de dados não estruturados.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Eles não seguem um esquema fixo de linhas e colunas, ao contrário dos dados de uma tabela relacional.',
    tip: 'Cabe direto em linhas e colunas? Estruturado.',
  },
  {
    id: 'inf-linux',
    topicId: 'informatica',
    type: 'true_false',
    assunto: 'Sistemas operacionais',
    timeLimit: 60,
    question:
      'Julgue o item: na configuração usual do Linux, os arquivos Prova.txt e prova.txt podem existir na mesma pasta.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Os sistemas de arquivos usuais do Linux diferenciam maiúsculas de minúsculas, então são dois nomes distintos.',
    tip: 'No Linux, A e a são letras diferentes.',
  },

  // Direito Processual Civil
  {
    id: 'cpc-contagem',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Prazos processuais',
    timeLimit: 75,
    question:
      'Segundo o Código de Processo Civil, salvo disposição em contrário, os prazos processuais em dias são contados:',
    options: choices(
      'em dias corridos, incluindo o dia do começo.',
      'em dias úteis, excluindo o dia do começo e incluindo o do vencimento.',
      'em dias úteis, incluindo o dia do começo e o do vencimento.',
      'em dias corridos, excluindo o dia do começo e incluindo o do vencimento.',
      'em dias úteis, incluindo o dia do começo e excluindo o do vencimento.',
    ),
    answer: 'B',
    explanation:
      'Contam-se só os dias úteis, o que elimina A e D. Exclui-se o dia do começo e inclui-se o do vencimento, o que elimina C e E.',
    tip: 'Exclui o começo, inclui o fim, só dias úteis.',
    source: 'CPC, arts. 219 e 224',
  },
  {
    id: 'cpc-contestacao',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Resposta do réu',
    timeLimit: 50,
    question:
      'No procedimento comum, o prazo para o réu oferecer contestação é de:',
    options: choices(
      '5 dias.',
      '10 dias.',
      '15 dias.',
      '20 dias.',
      '30 dias.',
    ),
    answer: 'C',
    explanation:
      'O art. 335 fixa 15 dias. O prazo de 5 dias é o dos embargos de declaração.',
    tip: '15 dias é o prazo mais comum do CPC: contestação e quase todos os recursos.',
    source: 'CPC, art. 335',
  },
  {
    id: 'cpc-embargos',
    topicId: 'processo-civil',
    type: 'true_false',
    assunto: 'Recursos',
    timeLimit: 55,
    question:
      'Julgue o item: os embargos de declaração são opostos no prazo de 5 dias e dependem do pagamento de preparo.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O prazo está certo, mas os embargos de declaração não se sujeitam a preparo.',
    tip: 'Embargos de declaração: 5 dias, sem preparo.',
    source: 'CPC, art. 1.023',
  },
  {
    id: 'cpc-revelia',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Resposta do réu',
    timeLimit: 80,
    question:
      'Mesmo sem contestação, a revelia NÃO gera presunção de veracidade dos fatos alegados pelo autor quando:',
    options: choices(
      'o litígio versar sobre direitos indisponíveis.',
      'o réu tiver sido citado pessoalmente.',
      'o autor pedir o julgamento antecipado.',
      'a causa tiver valor inferior a dez salários mínimos.',
      'o réu for pessoa jurídica de direito privado.',
    ),
    answer: 'A',
    explanation:
      'É uma das exceções do art. 345. As situações das demais alternativas não estão na lista de exceções.',
    tip: 'Direito indisponível não se perde pelo silêncio do réu.',
    source: 'CPC, arts. 344 e 345',
  },
  {
    id: 'cpc-onus',
    topicId: 'processo-civil',
    type: 'true_false',
    assunto: 'Prova',
    timeLimit: 60,
    question:
      'Julgue o item: em regra, cabe ao réu provar a existência de fato impeditivo, modificativo ou extintivo do direito do autor.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O autor prova o fato constitutivo do seu direito; o réu, os fatos que impedem, modificam ou extinguem esse direito.',
    tip: 'Autor constrói. Réu impede, modifica ou extingue.',
    source: 'CPC, art. 373',
  },
  {
    id: 'cpc-fazenda',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Prazos processuais',
    timeLimit: 75,
    question:
      'Segundo o Código de Processo Civil, tem prazo em dobro para todas as suas manifestações processuais:',
    options: choices(
      'a sociedade de economia mista.',
      'a empresa pública exploradora de atividade econômica.',
      'a concessionária de serviço público.',
      'a parte com mais de sessenta anos.',
      'a autarquia municipal.',
    ),
    answer: 'E',
    explanation:
      'O prazo em dobro alcança a União, os Estados, o Distrito Federal, os Municípios e suas autarquias e fundações de direito público. Pessoas de direito privado não estão na lista (A, B e C). O idoso tem prioridade de tramitação, e não prazo em dobro (D).',
    tip: 'Direito público dobra. Direito privado, não.',
    source: 'CPC, art. 183',
  },
  {
    id: 'cpc-tutela',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Tutela provisória',
    timeLimit: 80,
    question:
      'A concessão da tutela de urgência exige elementos que evidenciem:',
    options: choices(
      'a certeza do direito e a revelia do réu.',
      'a probabilidade do direito e o pagamento de caução.',
      'o abuso do direito de defesa e a prova documental.',
      'a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo.',
      'o perigo de dano e a concordância da parte contrária.',
    ),
    answer: 'D',
    explanation:
      'São os requisitos do art. 300. A caução pode ser exigida conforme o caso, mas não é requisito fixo (B). O abuso do direito de defesa é hipótese de tutela da evidência (C). A lei não exige certeza (A) nem concordância da outra parte (E).',
    tip: 'Urgência: probabilidade + perigo ou risco.',
    source: 'CPC, art. 300',
  },
  {
    id: 'cpc-recursos',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Recursos',
    timeLimit: 65,
    question:
      'Assinale a alternativa que NÃO apresenta um recurso previsto no art. 994 do Código de Processo Civil.',
    options: choices(
      'Apelação.',
      'Mandado de segurança.',
      'Agravo interno.',
      'Embargos de divergência.',
      'Recurso especial.',
    ),
    answer: 'B',
    explanation:
      'O mandado de segurança é uma ação constitucional, e não um recurso. As demais alternativas estão na lista do art. 994.',
    tip: 'Recurso continua o mesmo processo. Mandado de segurança inicia outro.',
    source: 'CPC, art. 994',
  },
  {
    id: 'cpc-inercia',
    topicId: 'processo-civil',
    type: 'true_false',
    assunto: 'Normas fundamentais',
    timeLimit: 50,
    question:
      'Julgue o item: em regra, o processo começa por iniciativa da parte e se desenvolve por impulso oficial.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A parte provoca o Judiciário, e depois cabe ao juiz conduzir o andamento, salvo as exceções previstas em lei.',
    tip: 'A parte liga o motor; o juiz dirige.',
    source: 'CPC, art. 2º',
  },
  {
    id: 'cpc-audiencia',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Audiência de conciliação',
    timeLimit: 75,
    question:
      'A audiência de conciliação ou mediação deve ser designada com antecedência mínima, e o réu, citado com antecedência mínima, respectivamente, de:',
    options: choices(
      '30 dias e 20 dias.',
      '20 dias e 30 dias.',
      '15 dias e 10 dias.',
      '30 dias e 15 dias.',
      '60 dias e 30 dias.',
    ),
    answer: 'A',
    explanation:
      'O juiz designa a audiência com pelo menos 30 dias de antecedência, e o réu deve ser citado com pelo menos 20. A opção B inverte os prazos, e as demais trazem números que o artigo não prevê.',
    tip: 'Marca com 30, cita com 20.',
    source: 'CPC, art. 334',
  },
  {
    id: 'cpc-recesso',
    topicId: 'processo-civil',
    type: 'true_false',
    assunto: 'Prazos processuais',
    timeLimit: 50,
    question:
      'Julgue o item: o curso dos prazos processuais fica suspenso entre 20 de dezembro e 20 de janeiro, inclusive.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a suspensão do art. 220. Suspender é parar a contagem, que depois continua de onde estava.',
    tip: 'De 20 a 20: dezembro a janeiro.',
    source: 'CPC, art. 220',
  },
  {
    id: 'cpc-litisconsortes',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Prazos processuais',
    timeLimit: 80,
    question:
      'Em processo com autos físicos, os litisconsortes têm prazo em dobro quando:',
    options: choices(
      'forem mais de dois no mesmo polo.',
      'pedirem o benefício ao juiz antes da contestação.',
      'estiverem representados pelo mesmo advogado.',
      'tiverem procuradores diferentes, de escritórios distintos.',
      'residirem em comarcas diferentes.',
    ),
    answer: 'D',
    explanation:
      'O prazo em dobro depende de procuradores diferentes, de escritórios distintos, e não exige requerimento (B). O número de litisconsortes (A) e a residência (E) não importam, e o mesmo advogado afasta o benefício (C).',
    tip: 'Autos físicos + advogados de escritórios distintos = prazo em dobro. Em autos eletrônicos, não.',
    source: 'CPC, art. 229',
  },
  {
    id: 'cpc-defensoria',
    topicId: 'processo-civil',
    type: 'true_false',
    assunto: 'Prazos processuais',
    timeLimit: 50,
    question:
      'Julgue o item: a Defensoria Pública tem prazo em quádruplo para contestar.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A Defensoria Pública tem prazo em dobro para todas as suas manifestações processuais.',
    tip: 'Hoje, prazo especial no CPC é em dobro. Quádruplo ficou no código antigo.',
    source: 'CPC, art. 186',
  },
  {
    id: 'cpc-prazo-recursos',
    topicId: 'processo-civil',
    type: 'multiple_choice',
    assunto: 'Recursos',
    timeLimit: 55,
    question:
      'Excetuados os embargos de declaração, o prazo para interpor os recursos previstos no Código de Processo Civil é de:',
    options: choices(
      '5 dias.',
      '8 dias.',
      '10 dias.',
      '30 dias.',
      '15 dias.',
    ),
    answer: 'E',
    explanation:
      'O CPC unificou em 15 dias o prazo dos recursos e das respostas a eles. O prazo de 5 dias (A) é justamente o dos embargos de declaração.',
    tip: 'Recursos: 15 dias. Embargos de declaração: 5.',
    source: 'CPC, art. 1.003, § 5º',
  },
  {
    id: 'cpc-arbitragem',
    topicId: 'processo-civil',
    type: 'true_false',
    assunto: 'Normas fundamentais',
    timeLimit: 50,
    question:
      'Julgue o item: o Código de Processo Civil proíbe a arbitragem, porque nenhuma lesão a direito pode ser excluída da apreciação judicial.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O mesmo artigo que garante o acesso à Justiça permite a arbitragem, na forma da lei, e incentiva a solução consensual dos conflitos.',
    tip: 'Acesso à Justiça e arbitragem convivem no art. 3º.',
    source: 'CPC, art. 3º',
  },

  // Direito Tributário
  {
    id: 'tri-conceito',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Conceito de tributo',
    timeLimit: 75,
    question:
      'Segundo o conceito do Código Tributário Nacional, o tributo:',
    options: choices(
      'pode constituir sanção de ato ilícito.',
      'é instituído em lei e cobrado por atividade administrativa vinculada.',
      'pode ser cobrado conforme a conveniência da Administração.',
      'é uma prestação facultativa, paga em moeda.',
      'pode ser instituído por contrato com o contribuinte.',
    ),
    answer: 'B',
    explanation:
      'O tributo é prestação compulsória (D), instituída em lei (E) e cobrada por atividade plenamente vinculada, sem margem de conveniência (C). Ele não é punição por ato ilícito (A): essa é a função da multa.',
    tip: 'Tributo não é castigo. Multa é.',
    source: 'CTN, art. 3º',
  },
  {
    id: 'tri-natureza',
    topicId: 'tributario',
    type: 'true_false',
    assunto: 'Conceito de tributo',
    timeLimit: 55,
    question:
      'Julgue o item: a natureza jurídica específica do tributo é determinada pela denominação que a lei lhe dá.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Quem determina a natureza jurídica é o fato gerador. O CTN considera irrelevantes a denominação e a destinação legal do produto da arrecadação.',
    tip: 'Não importa o nome, importa o fato gerador.',
    source: 'CTN, art. 4º',
  },
  {
    id: 'tri-imposto',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Espécies tributárias',
    timeLimit: 65,
    question:
      'O tributo cujo fato gerador é uma situação independente de qualquer atividade estatal específica, relativa ao contribuinte, é:',
    options: choices(
      'o imposto.',
      'a taxa.',
      'a contribuição de melhoria.',
      'a tarifa.',
      'o preço público.',
    ),
    answer: 'A',
    explanation:
      'É a definição de imposto. A taxa se liga ao poder de polícia ou a um serviço (B), e a contribuição de melhoria, a obra pública (C). Tarifa e preço público não são tributos (D e E).',
    tip: 'Imposto não promete nada em troca ao contribuinte.',
    source: 'CTN, art. 16',
  },
  {
    id: 'tri-taxa',
    topicId: 'tributario',
    type: 'true_false',
    assunto: 'Espécies tributárias',
    timeLimit: 60,
    question:
      'Julgue o item: a taxa pode ser cobrada pela utilização potencial de serviço público específico e divisível posto à disposição do contribuinte.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A Constituição e o CTN admitem a cobrança pela utilização efetiva ou potencial, desde que o serviço seja específico e divisível.',
    tip: 'Taxa: poder de polícia ou serviço específico e divisível, usado ou à disposição.',
    source: 'CF/88, art. 145, II; CTN, art. 77',
  },
  {
    id: 'tri-melhoria',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Espécies tributárias',
    timeLimit: 70,
    question:
      'Segundo o Código Tributário Nacional, a contribuição de melhoria tem como pressuposto:',
    options: choices(
      'o exercício do poder de polícia.',
      'a prestação de serviço público divisível.',
      'a simples realização de obra pública.',
      'a valorização imobiliária decorrente de obra pública.',
      'a transmissão onerosa de bem imóvel.',
    ),
    answer: 'D',
    explanation:
      'Não basta a obra (C): é preciso que dela decorra valorização do imóvel. As opções A e B descrevem taxas, e a E, um imposto municipal.',
    tip: 'Sem valorização, sem contribuição de melhoria.',
    source: 'CTN, art. 81',
  },
  {
    id: 'tri-obrigacao',
    topicId: 'tributario',
    type: 'true_false',
    assunto: 'Obrigação tributária',
    timeLimit: 60,
    question:
      'Julgue o item: o pagamento de penalidade pecuniária é objeto da obrigação tributária acessória.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Pagar tributo ou penalidade pecuniária é objeto da obrigação principal. A acessória trata de deveres como emitir notas e entregar declarações.',
    tip: 'Envolve pagar? Principal. Envolve fazer ou deixar de fazer? Acessória.',
    source: 'CTN, art. 113',
  },
  {
    id: 'tri-lancamento',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Crédito tributário',
    timeLimit: 70,
    question:
      'Segundo o Código Tributário Nacional, constituir o crédito tributário pelo lançamento compete privativamente:',
    options: choices(
      'ao juiz da execução fiscal.',
      'ao Poder Legislativo.',
      'à autoridade administrativa.',
      'ao próprio contribuinte.',
      'ao Ministério Público.',
    ),
    answer: 'C',
    explanation:
      'O art. 142 atribui o lançamento, de forma privativa, à autoridade administrativa. As demais alternativas indicam quem não tem essa competência.',
    tip: 'Lançamento é ato da autoridade administrativa.',
    source: 'CTN, art. 142',
  },
  {
    id: 'tri-suspensao',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Crédito tributário',
    timeLimit: 65,
    question:
      'Assinale a alternativa que apresenta causa de suspensão da exigibilidade do crédito tributário.',
    options: choices(
      'O pagamento.',
      'A isenção.',
      'A anistia.',
      'A remissão.',
      'A moratória.',
    ),
    answer: 'E',
    explanation:
      'A moratória suspende. Pagamento e remissão extinguem o crédito (A e D), e isenção e anistia o excluem (B e C).',
    tip: 'Excluem só duas: isenção e anistia.',
    source: 'CTN, arts. 151, 156 e 175',
  },
  {
    id: 'tri-extincao',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Crédito tributário',
    timeLimit: 65,
    question:
      'Assinale a alternativa que apresenta causa de extinção do crédito tributário.',
    options: choices(
      'A isenção.',
      'A remissão.',
      'A moratória.',
      'A anistia.',
      'O depósito do montante integral.',
    ),
    answer: 'B',
    explanation:
      'A remissão é o perdão do crédito e o extingue. Isenção e anistia excluem (A e D), e moratória e depósito integral suspendem (C e E).',
    tip: 'Remissão perdoa a dívida. Anistia perdoa a infração.',
    source: 'CTN, arts. 151, 156 e 175',
  },
  {
    id: 'tri-exclusao',
    topicId: 'tributario',
    type: 'true_false',
    assunto: 'Crédito tributário',
    timeLimit: 45,
    question:
      'Julgue o item: a isenção e a anistia excluem o crédito tributário.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'São as duas únicas causas de exclusão listadas no art. 175.',
    tip: 'Exclusão: isenção e anistia.',
    source: 'CTN, art. 175',
  },
  {
    id: 'tri-dispensa',
    topicId: 'tributario',
    type: 'true_false',
    assunto: 'Obrigação tributária',
    timeLimit: 60,
    question:
      'Julgue o item: a exclusão do crédito tributário dispensa o contribuinte de cumprir as obrigações acessórias.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O CTN diz o contrário: mesmo com isenção ou anistia, as obrigações acessórias continuam exigíveis.',
    tip: 'Isento ainda declara.',
    source: 'CTN, art. 175, parágrafo único',
  },
  {
    id: 'tri-prazos',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Decadência e prescrição',
    timeLimit: 70,
    question:
      'Os prazos para a Fazenda Pública constituir o crédito tributário e para ajuizar a ação de cobrança são, respectivamente, de:',
    options: choices(
      '5 anos e 5 anos.',
      '5 anos e 10 anos.',
      '10 anos e 5 anos.',
      '2 anos e 5 anos.',
      '3 anos e 5 anos.',
    ),
    answer: 'A',
    explanation:
      'São 5 anos para constituir (decadência) e 5 anos para cobrar (prescrição). O que muda é o início da contagem.',
    tip: 'Decadência: antes do crédito constituído. Prescrição: depois.',
    source: 'CTN, arts. 173 e 174',
  },
  {
    id: 'tri-legalidade',
    topicId: 'tributario',
    type: 'true_false',
    assunto: 'Limitações ao poder de tributar',
    timeLimit: 55,
    question:
      'Julgue o item: a Constituição proíbe a União, os Estados, o Distrito Federal e os Municípios de exigir ou aumentar tributo sem lei que o estabeleça.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É o princípio da legalidade tributária, que vale para todos os entes da Federação.',
    tip: 'Sem lei, sem tributo.',
    source: 'CF/88, art. 150, I',
  },
  {
    id: 'tri-emprestimo',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Competência tributária',
    timeLimit: 70,
    question:
      'Segundo a Constituição, os empréstimos compulsórios podem ser instituídos:',
    options: choices(
      'pela União, por decreto.',
      'pelos Estados, por lei complementar.',
      'pela União, por lei complementar.',
      'pelos Municípios, por lei ordinária.',
      'por qualquer ente, por lei complementar.',
    ),
    answer: 'C',
    explanation:
      'A competência é só da União, o que elimina B, D e E, e o instrumento é a lei complementar, o que elimina A.',
    tip: 'Empréstimo compulsório: União + lei complementar.',
    source: 'CF/88, art. 148',
  },
  {
    id: 'tri-municipios',
    topicId: 'tributario',
    type: 'multiple_choice',
    assunto: 'Competência tributária',
    timeLimit: 65,
    question:
      'Segundo a Constituição, compete aos Municípios instituir imposto sobre:',
    options: choices(
      'renda e proventos de qualquer natureza.',
      'propriedade territorial rural.',
      'importação de produtos estrangeiros.',
      'transmissão causa mortis e doação.',
      'propriedade predial e territorial urbana.',
    ),
    answer: 'E',
    explanation:
      'O IPTU é municipal. Renda, propriedade rural e importação são da União (A, B e C), e transmissão causa mortis e doação, dos Estados e do Distrito Federal (D).',
    tip: 'Urbano é do Município. Rural é da União.',
    source: 'CF/88, arts. 153, 155 e 156',
  },

  // Direito Previdenciário
  {
    id: 'prev-seguridade',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Seguridade social',
    timeLimit: 50,
    question:
      'Julgue o item: a seguridade social abrange ações destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'São as três áreas citadas no art. 194. A previdência é apenas uma delas.',
    tip: 'PAS: Previdência, Assistência e Saúde.',
    source: 'CF/88, art. 194',
  },
  {
    id: 'prev-filiacao',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Seguridade social',
    timeLimit: 50,
    question:
      'Julgue o item: o Regime Geral de Previdência Social tem caráter contributivo e filiação obrigatória.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É o que estabelece o art. 201, que também exige critérios de equilíbrio financeiro e atuarial.',
    tip: 'Previdência: contributiva e obrigatória.',
    source: 'CF/88, art. 201',
  },
  {
    id: 'prev-assistencia',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Seguridade social',
    timeLimit: 50,
    question:
      'Julgue o item: para receber a assistência social, a pessoa precisa ter contribuído para a seguridade social.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A assistência social é prestada a quem dela necessitar, independentemente de contribuição. Quem exige contribuição é a previdência.',
    tip: 'Assistência olha a necessidade. Previdência olha a contribuição.',
    source: 'CF/88, art. 203',
  },
  {
    id: 'prev-idade',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Aposentadoria',
    timeLimit: 60,
    question:
      'Julgue o item: pela regra geral do art. 201 da Constituição, a idade mínima para a aposentadoria do trabalhador urbano no regime geral é de 65 anos, tanto para homens quanto para mulheres.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A idade é de 65 anos para homens e de 62 anos para mulheres, observado o tempo mínimo de contribuição.',
    tip: 'Regra geral urbana: 65 e 62.',
    source: 'CF/88, art. 201, § 7º, I',
  },
  {
    id: 'prev-beneficiarios',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Beneficiários',
    timeLimit: 45,
    question:
      'Julgue o item: os beneficiários do Regime Geral de Previdência Social classificam-se como segurados e dependentes.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O segurado tem vínculo próprio com a previdência, e o dependente é beneficiário em razão do segurado.',
    tip: 'Beneficiário é gênero: segurado e dependente.',
    source: 'Lei nº 8.213/1991, art. 10',
  },
  {
    id: 'prev-graca',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Qualidade de segurado',
    timeLimit: 65,
    question:
      'Julgue o item: em regra, quem deixa de exercer atividade remunerada abrangida pela previdência mantém a qualidade de segurado por até 12 meses após a cessação das contribuições.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É o chamado período de graça, em que a pessoa continua protegida mesmo sem contribuir. A lei prevê hipóteses de prorrogação.',
    tip: 'Período de graça, regra geral: 12 meses.',
    source: 'Lei nº 8.213/1991, art. 15, II',
  },
  {
    id: 'prev-graca-acidente',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Qualidade de segurado',
    timeLimit: 65,
    question:
      'Julgue o item: quem recebe auxílio-acidente mantém a qualidade de segurado sem limite de prazo, independentemente de contribuições.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Quem está em gozo de benefício mantém a qualidade sem limite de prazo, mas a lei excetua expressamente o auxílio-acidente.',
    tip: 'Benefício mantém a qualidade, exceto o auxílio-acidente.',
    source: 'Lei nº 8.213/1991, art. 15, I',
  },
  {
    id: 'prev-conjuge',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Dependentes',
    timeLimit: 55,
    question:
      'Julgue o item: para ser dependente do segurado, o cônjuge precisa comprovar a dependência econômica.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A dependência econômica do cônjuge, do companheiro e do filho da primeira classe é presumida. As demais pessoas precisam comprová-la.',
    tip: 'Primeira classe: dependência presumida.',
    source: 'Lei nº 8.213/1991, art. 16, I e § 4º',
  },
  {
    id: 'prev-classes',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Dependentes',
    timeLimit: 60,
    question:
      'Julgue o item: a existência de dependente de uma classe exclui do direito às prestações os dependentes das classes seguintes.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'As classes seguem uma ordem. Havendo cônjuge ou filho na primeira, os pais e os irmãos, das classes seguintes, não recebem.',
    tip: 'Uma classe afasta a outra; na mesma classe, divide-se.',
    source: 'Lei nº 8.213/1991, art. 16, § 1º',
  },
  {
    id: 'prev-carencia',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Carência',
    timeLimit: 55,
    question:
      'Julgue o item: em regra, a concessão do auxílio-doença depende de carência de 12 contribuições mensais.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a regra do art. 25. Há dispensa em casos como acidente de qualquer natureza e doença do trabalho.',
    tip: 'Incapacidade: 12 contribuições, em regra.',
    source: 'Lei nº 8.213/1991, art. 25, I',
  },
  {
    id: 'prev-pensao',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Carência',
    timeLimit: 55,
    question:
      'Julgue o item: a concessão da pensão por morte depende de carência de 12 contribuições mensais.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A pensão por morte independe de carência, assim como o salário-família e o auxílio-acidente.',
    tip: 'Sem carência: pensão por morte, salário-família e auxílio-acidente.',
    source: 'Lei nº 8.213/1991, art. 26, I',
  },
  {
    id: 'prev-acidente',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Carência',
    timeLimit: 60,
    question:
      'Julgue o item: no caso de acidente de qualquer natureza, a concessão do auxílio-doença independe de carência.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O acidente, dentro ou fora do trabalho, dispensa a carência, assim como a doença profissional ou do trabalho.',
    tip: 'Acidente não tem hora marcada, então não exige carência.',
    source: 'Lei nº 8.213/1991, art. 26, II',
  },
  {
    id: 'prev-dia-16',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Benefícios por incapacidade',
    timeLimit: 60,
    question:
      'Julgue o item: para o segurado empregado, o auxílio-doença é devido, em regra, a contar do décimo sexto dia do afastamento da atividade.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É a regra do art. 60. Para os demais segurados, conta-se da data do início da incapacidade.',
    tip: 'Empregado: do 16º dia. Demais: do início da incapacidade.',
    source: 'Lei nº 8.213/1991, art. 60',
  },
  {
    id: 'prev-indenizacao',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Benefícios por incapacidade',
    timeLimit: 60,
    question:
      'Julgue o item: o auxílio-acidente corresponde a 100% do salário de benefício do segurado.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O auxílio-acidente tem natureza de indenização e corresponde a 50% do salário de benefício.',
    tip: 'Auxílio-acidente: indenização de 50%.',
    source: 'Lei nº 8.213/1991, art. 86',
  },
  {
    id: 'prev-reclusao',
    topicId: 'previdenciario',
    type: 'true_false',
    assunto: 'Dependentes',
    timeLimit: 55,
    question:
      'Julgue o item: o auxílio-reclusão é pago ao próprio segurado de baixa renda recolhido à prisão.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O benefício é devido aos dependentes do segurado de baixa renda recolhido em regime fechado, nas condições da pensão por morte.',
    tip: 'Quem recebe o auxílio-reclusão são os dependentes.',
    source: 'Lei nº 8.213/1991, art. 80',
  },

  // Múltipla escolha de Penal, Informática e Previdenciário, para as provas nesse formato
  {
    id: 'pen-mc-tentativa',
    topicId: 'penal',
    type: 'multiple_choice',
    assunto: 'Teoria do crime',
    timeLimit: 75,
    question:
      'Segundo o Código Penal, o crime é tentado quando:',
    options: choices(
      'o agente apenas planeja a conduta, sem iniciar a execução.',
      'o agente desiste voluntariamente de prosseguir na execução.',
      'o resultado ocorre, mas o agente repara o dano.',
      'a execução é iniciada, mas o crime não se consuma por circunstâncias alheias à vontade do agente.',
      'o meio usado é absolutamente ineficaz para produzir o resultado.',
    ),
    answer: 'D',
    explanation:
      'Na tentativa, o agente quer consumar o crime e é impedido por algo alheio à sua vontade. Só planejar, em regra, não é punível (A). Parar por vontade própria é desistência voluntária (B). Se o resultado ocorreu, o crime se consumou (C). Meio absolutamente ineficaz caracteriza crime impossível (E).',
    tip: 'Tentativa: quis e não conseguiu. Desistência: podia e não quis.',
    source: 'Código Penal, arts. 14, 15 e 17',
  },
  {
    id: 'pen-mc-impossivel',
    topicId: 'penal',
    type: 'multiple_choice',
    assunto: 'Teoria do crime',
    timeLimit: 80,
    question:
      'Com a intenção de matar, Caio aciona contra o rival um objeto que acreditava ser uma arma de fogo, mas que era uma réplica de plástico, incapaz de efetuar disparos. A situação caracteriza:',
    options: choices(
      'tentativa de homicídio.',
      'crime impossível.',
      'desistência voluntária.',
      'arrependimento eficaz.',
      'arrependimento posterior.',
    ),
    answer: 'B',
    explanation:
      'A réplica é meio absolutamente ineficaz para matar por disparo, por isso não se pune a tentativa (A). Caio não desistiu (C), não agiu para evitar o resultado (D) nem reparou dano algum (E).',
    tip: 'Meio que nunca funcionaria: crime impossível.',
    source: 'Código Penal, art. 17',
  },
  {
    id: 'pen-mc-corrupcao-ativa',
    topicId: 'penal',
    type: 'multiple_choice',
    assunto: 'Crimes contra a Administração',
    timeLimit: 80,
    question:
      'Um motorista oferece dinheiro a um policial para que ele deixe de lavrar uma multa. O policial recusa a oferta. O motorista:',
    options: choices(
      'não cometeu crime, porque a oferta foi recusada.',
      'cometeu corrupção passiva.',
      'cometeu concussão.',
      'cometeu prevaricação.',
      'cometeu corrupção ativa.',
    ),
    answer: 'E',
    explanation:
      'Oferecer vantagem indevida a funcionário público para que ele omita ato de ofício já configura corrupção ativa, ainda que ele recuse (A). Corrupção passiva (B), concussão (C) e prevaricação (D) são crimes praticados por funcionário público.',
    tip: 'Quem oferece: ativa. Quem solicita ou recebe: passiva.',
    source: 'Código Penal, art. 333',
  },
  {
    id: 'pen-mc-corrupcao-passiva',
    topicId: 'penal',
    type: 'multiple_choice',
    assunto: 'Crimes contra a Administração',
    timeLimit: 80,
    question:
      'Em razão do cargo, um fiscal solicita dinheiro a um comerciante para acelerar um processo, sem exigir nem ameaçar. O fiscal cometeu:',
    options: choices(
      'concussão.',
      'peculato.',
      'corrupção passiva.',
      'corrupção ativa.',
      'prevaricação.',
    ),
    answer: 'C',
    explanation:
      'Solicitar vantagem indevida em razão da função é corrupção passiva. Na concussão, o verbo é exigir (A). No peculato, há apropriação, desvio ou subtração de bem (B). A corrupção ativa é de quem oferece ou promete (D). Na prevaricação, o motivo é interesse ou sentimento pessoal (E).',
    tip: 'Solicitar é passiva. Exigir é concussão.',
    source: 'Código Penal, arts. 316 e 317',
  },
  {
    id: 'pen-mc-dolo',
    topicId: 'penal',
    type: 'multiple_choice',
    assunto: 'Teoria do crime',
    timeLimit: 70,
    question:
      'Pelo Código Penal, quando o agente não quer diretamente o resultado, mas assume o risco de produzi-lo, o crime é:',
    options: choices(
      'doloso.',
      'culposo, por imprudência.',
      'culposo, por negligência.',
      'culposo, por imperícia.',
      'impossível.',
    ),
    answer: 'A',
    explanation:
      'O Código equipara querer o resultado a assumir o risco de produzi-lo: nos dois casos, o crime é doloso. É o chamado dolo eventual. Na culpa (B, C e D), o agente causa o resultado sem querer nem aceitar que ele ocorra. O crime impossível (E) depende de meio ineficaz ou objeto impróprio.',
    tip: 'Assumiu o risco: dolo eventual.',
    source: 'Código Penal, art. 18',
  },
  {
    id: 'pen-mc-peculato-culposo',
    topicId: 'penal',
    type: 'multiple_choice',
    assunto: 'Crimes contra a Administração',
    timeLimit: 85,
    question:
      'Por descuido, um servidor deixa aberto o depósito da repartição, e um terceiro furta bens do local. O servidor repara todo o dano antes da sentença irrecorrível. Quanto ao peculato culposo, a reparação:',
    options: choices(
      'não produz efeito penal.',
      'extingue a punibilidade.',
      'reduz a pena pela metade.',
      'transforma o crime em prevaricação.',
      'depende do perdão da Administração.',
    ),
    answer: 'B',
    explanation:
      'No peculato culposo, reparar o dano antes da sentença irrecorrível extingue a punibilidade, sem depender de perdão (E). A redução pela metade vale quando a reparação é posterior a essa sentença (C).',
    tip: 'Reparou antes: extingue. Depois: metade.',
    source: 'Código Penal, art. 312, §§ 2º e 3º',
  },
  {
    id: 'inf-mc-backup',
    topicId: 'informatica',
    type: 'multiple_choice',
    assunto: 'Segurança da informação',
    timeLimit: 75,
    question:
      'Uma rotina de backup copia apenas os arquivos criados ou alterados desde o último backup, seja ele completo ou parcial. Esse tipo de backup é o:',
    options: choices(
      'incremental.',
      'diferencial.',
      'completo.',
      'de imagem do disco.',
      'de espelhamento em tempo real.',
    ),
    answer: 'A',
    explanation:
      'O incremental considera o último backup de qualquer tipo. O diferencial copia tudo o que mudou desde o último backup completo (B). O completo copia todos os arquivos selecionados (C). A imagem copia o disco inteiro (D), e o espelhamento replica os dados continuamente (E).',
    tip: 'Diferencial olha para o último completo. Incremental, para o último de todos.',
  },
  {
    id: 'inf-mc-iaas',
    topicId: 'informatica',
    type: 'multiple_choice',
    assunto: 'Computação em nuvem',
    timeLimit: 75,
    question:
      'Uma empresa contrata máquinas virtuais na nuvem e fica responsável por instalar e atualizar o sistema operacional e os programas. O modelo de serviço contratado é:',
    options: choices(
      'SaaS.',
      'PaaS.',
      'intranet.',
      'IaaS.',
      'VPN.',
    ),
    answer: 'D',
    explanation:
      'Na infraestrutura como serviço, o provedor entrega servidores, rede e armazenamento, e o cliente cuida do sistema operacional para cima. No PaaS, o provedor também cuida do sistema (B). No SaaS, entrega o programa pronto (A). Intranet (C) e VPN (E) não são modelos de serviço em nuvem.',
    tip: 'Quanto mais o cliente administra, mais perto do IaaS.',
  },
  {
    id: 'inf-mc-planilha',
    topicId: 'informatica',
    type: 'multiple_choice',
    assunto: 'Planilhas eletrônicas',
    timeLimit: 85,
    question:
      'No Excel em português, as células A1, A2 e A3 contêm 4, 6 e 8. O resultado da fórmula =SE(MÉDIA(A1:A3)>=6;SOMA(A1:A3);0) é:',
    options: choices(
      '0',
      '18',
      '6',
      '8',
      '3',
    ),
    answer: 'B',
    explanation:
      'A média é (4 + 6 + 8) / 3 = 6. Como 6 é maior ou igual a 6, a condição é verdadeira, e a fórmula devolve a soma: 18. O resultado seria 0 se a condição fosse falsa.',
    tip: 'SE(teste; valor se verdadeiro; valor se falso).',
  },
  {
    id: 'inf-mc-dns',
    topicId: 'informatica',
    type: 'multiple_choice',
    assunto: 'Redes de computadores',
    timeLimit: 65,
    question:
      'O serviço que traduz nomes de domínio, como www.exemplo.com.br, em endereços IP é o:',
    options: choices(
      'DHCP.',
      'SMTP.',
      'FTP.',
      'HTTP.',
      'DNS.',
    ),
    answer: 'E',
    explanation:
      'O DNS resolve nomes em endereços IP. O DHCP distribui configurações de rede aos dispositivos (A), o SMTP envia e-mails (B), o FTP transfere arquivos (C) e o HTTP transfere páginas da web (D).',
    tip: 'DNS: a agenda de contatos da Internet.',
  },
  {
    id: 'inf-mc-email',
    topicId: 'informatica',
    type: 'multiple_choice',
    assunto: 'Internet e intranet',
    timeLimit: 75,
    question:
      'Um usuário lê os mesmos e-mails no celular e no computador, com pastas e mensagens lidas sincronizadas no servidor. O protocolo de recebimento projetado para esse uso é o:',
    options: choices(
      'SMTP.',
      'POP3.',
      'DHCP.',
      'IMAP.',
      'FTP.',
    ),
    answer: 'D',
    explanation:
      'O IMAP mantém as mensagens no servidor e sincroniza pastas e estados entre os dispositivos. O POP3 foi pensado para baixar as mensagens, sem essa sincronização (B). O SMTP serve ao envio (A). DHCP (C) e FTP (E) não são protocolos de e-mail.',
    tip: 'SMTP envia. POP3 baixa. IMAP sincroniza.',
  },
  {
    id: 'inf-mc-criptografia',
    topicId: 'informatica',
    type: 'multiple_choice',
    assunto: 'Segurança da informação',
    timeLimit: 80,
    question:
      'Com criptografia assimétrica, Bruno quer enviar a Ana um arquivo que só ela consiga abrir. Para cifrar o arquivo, ele deve usar:',
    options: choices(
      'a chave pública dele.',
      'a chave privada dele.',
      'a chave pública de Ana.',
      'a chave privada de Ana.',
      'a chave privada da autoridade certificadora.',
    ),
    answer: 'C',
    explanation:
      'O que é cifrado com a chave pública de Ana só abre com a chave privada dela, que ninguém mais deve ter (D). A chave privada de Bruno é usada na assinatura digital (B). O que ele cifrasse com a própria chave pública só ele abriria (A). A chave da autoridade certificadora serve para assinar certificados (E).',
    tip: 'Sigilo: chave pública de quem vai receber.',
  },
  {
    id: 'prev-mc-reclusao',
    topicId: 'previdenciario',
    type: 'multiple_choice',
    assunto: 'Carência',
    timeLimit: 70,
    question:
      'Pela Lei nº 8.213/1991, a concessão do auxílio-reclusão depende de carência de:',
    options: choices(
      '3 contribuições mensais.',
      '6 contribuições mensais.',
      '12 contribuições mensais.',
      '24 contribuições mensais.',
      '180 contribuições mensais.',
    ),
    answer: 'D',
    explanation:
      'A lei exige 24 contribuições mensais para o auxílio-reclusão. As 12 contribuições são a regra do auxílio-doença e da aposentadoria por invalidez (C). Os demais números não correspondem a esse benefício.',
    tip: 'Auxílio-doença, 12. Auxílio-reclusão, o dobro.',
    source: 'Lei nº 8.213/1991, art. 25, I e IV',
  },
  {
    id: 'prev-mc-dependente',
    topicId: 'previdenciario',
    type: 'multiple_choice',
    assunto: 'Dependentes',
    timeLimit: 65,
    question:
      'Entre os benefícios do Regime Geral de Previdência Social, é devido ao dependente do segurado:',
    options: choices(
      'a pensão por morte.',
      'o auxílio-doença.',
      'o auxílio-acidente.',
      'o salário-maternidade.',
      'a aposentadoria especial.',
    ),
    answer: 'A',
    explanation:
      'A pensão por morte e o auxílio-reclusão são as prestações pecuniárias devidas aos dependentes. As demais alternativas trazem benefícios do próprio segurado.',
    tip: 'Dependente recebe na morte ou na prisão do segurado.',
    source: 'Lei nº 8.213/1991, art. 18, II',
  },
  {
    id: 'prev-mc-facultativo',
    topicId: 'previdenciario',
    type: 'multiple_choice',
    assunto: 'Qualidade de segurado',
    timeLimit: 70,
    question:
      'Após deixar de contribuir, o segurado facultativo mantém essa qualidade por até:',
    options: choices(
      '3 meses.',
      '6 meses.',
      '12 meses.',
      '24 meses.',
      '36 meses.',
    ),
    answer: 'B',
    explanation:
      'Para o segurado facultativo, o prazo é de até 6 meses após a cessação das contribuições. Os 12 meses valem, em regra, para quem deixou de exercer atividade remunerada (C), e os 3 meses, para o incorporado às Forças Armadas, após o licenciamento (A).',
    tip: 'Facultativo: metade do prazo comum.',
    source: 'Lei nº 8.213/1991, art. 15, II, V e VI',
  },
  {
    id: 'prev-mc-primeira-classe',
    topicId: 'previdenciario',
    type: 'multiple_choice',
    assunto: 'Dependentes',
    timeLimit: 70,
    question:
      'Integra a primeira classe de dependentes do segurado, prevista na Lei nº 8.213/1991:',
    options: choices(
      'o pai.',
      'a mãe.',
      'a companheira.',
      'o irmão inválido.',
      'o irmão não emancipado menor de 21 anos.',
    ),
    answer: 'C',
    explanation:
      'O cônjuge, a companheira, o companheiro e os filhos nas condições da lei formam a primeira classe. Os pais estão na segunda (A e B), e os irmãos, na terceira (D e E).',
    tip: 'Ordem: cônjuge e filhos, pais, irmãos.',
    source: 'Lei nº 8.213/1991, art. 16, I a III',
  },
  {
    id: 'prev-mc-custeio',
    topicId: 'previdenciario',
    type: 'multiple_choice',
    assunto: 'Seguridade social',
    timeLimit: 70,
    question:
      'De acordo com a Constituição, a seguridade social é financiada:',
    options: choices(
      'somente pelos trabalhadores e aposentados.',
      'somente pelas empresas.',
      'apenas com recursos do orçamento da União.',
      'apenas por quem recebe os benefícios.',
      'por toda a sociedade, de forma direta e indireta.',
    ),
    answer: 'E',
    explanation:
      'O art. 195 prevê o financiamento por toda a sociedade, com recursos dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios e com contribuições sociais. Nenhum grupo custeia o sistema sozinho.',
    tip: 'Todos financiam a seguridade, direta ou indiretamente.',
    source: 'CF/88, art. 195',
  },
  {
    id: 'prev-mc-empregado',
    topicId: 'previdenciario',
    type: 'multiple_choice',
    assunto: 'Beneficiários',
    timeLimit: 80,
    question:
      'É segurado obrigatório do Regime Geral de Previdência Social, como empregado:',
    options: choices(
      'quem presta serviço à empresa, em caráter não eventual, sob subordinação e mediante remuneração.',
      'o estudante sem atividade remunerada que decide contribuir.',
      'o servidor titular de cargo efetivo amparado por regime próprio.',
      'o militar da União amparado por regime próprio.',
      'a pessoa desempregada que nunca trabalhou nem contribuiu.',
    ),
    answer: 'A',
    explanation:
      'Trabalho não eventual, subordinado e remunerado caracteriza o empregado. O estudante que decide contribuir é segurado facultativo (B). O servidor efetivo e o militar com regime próprio são excluídos do Regime Geral (C e D). Sem atividade nem contribuição, não há filiação (E).',
    tip: 'Empregado: habitual, subordinado e pago.',
    source: 'Lei nº 8.213/1991, arts. 11, 12 e 13',
  },

  // Trânsito, Trabalho, Contabilidade e Ética
  {
    id: 'tra-arterial',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Velocidade',
    timeLimit: 55,
    question:
      'Julgue o item: nas vias urbanas arteriais sem sinalização regulamentadora, a velocidade máxima é de 60 km/h.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O Código fixa 80 km/h no trânsito rápido, 60 nas arteriais, 40 nas coletoras e 30 nas locais.',
    tip: 'Urbanas, da mais rápida à mais lenta: 80, 60, 40, 30.',
    source: 'CTB, art. 61, § 1º, I',
  },
  {
    id: 'tra-local',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Velocidade',
    timeLimit: 55,
    question:
      'Julgue o item: nas vias urbanas locais sem sinalização regulamentadora, a velocidade máxima é de 40 km/h.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Nas vias locais, o limite é de 30 km/h. Os 40 km/h valem para as coletoras.',
    tip: 'Local é a mais lenta: 30 km/h.',
    source: 'CTB, art. 61, § 1º, I',
  },
  {
    id: 'tra-cinto',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Normas de circulação',
    timeLimit: 55,
    question:
      'Julgue o item: em regra, o cinto de segurança é obrigatório apenas para o condutor e para o passageiro do banco dianteiro.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O uso é obrigatório para condutor e passageiros em todas as vias do território nacional, salvo situações regulamentadas pelo Contran.',
    tip: 'Cinto: todos os ocupantes, em todas as vias.',
    source: 'CTB, art. 65',
  },
  {
    id: 'tra-cnh',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Habilitação',
    timeLimit: 55,
    question:
      'Julgue o item: a Carteira Nacional de Habilitação só pode ser emitida em meio físico.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Ela pode ser emitida em meio físico ou digital, a critério do candidato ou do condutor.',
    tip: 'CNH física ou digital: a escolha é do condutor.',
    source: 'CTB, art. 159, I',
  },
  {
    id: 'tra-recusa',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Álcool e direção',
    timeLimit: 55,
    question:
      'Julgue o item: recusar-se a fazer o teste que permite certificar a influência de álcool, na forma prevista no Código, é infração gravíssima.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'A recusa é infração autônoma, punida com multa multiplicada por dez e suspensão do direito de dirigir por 12 meses.',
    tip: 'Recusar o teste também é infração gravíssima.',
    source: 'CTB, art. 165-A',
  },
  {
    id: 'tra-vinte',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Velocidade',
    timeLimit: 55,
    question:
      'Julgue o item: ultrapassar em até 20% a velocidade máxima permitida, medida por equipamento hábil, é infração grave.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Até 20%, a infração é média. Acima de 20% e até 50%, é grave. Acima de 50%, é gravíssima.',
    tip: '20 e 50 são os degraus: média, grave, gravíssima.',
    source: 'CTB, art. 218',
  },
  {
    id: 'tra-pontos',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Penalidades',
    timeLimit: 55,
    question:
      'Julgue o item: o condutor sem nenhuma infração gravíssima na pontuação tem o direito de dirigir suspenso ao atingir 40 pontos em 12 meses.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O limite é de 40 pontos sem gravíssima, 30 com uma gravíssima e 20 com duas ou mais.',
    tip: 'Quanto mais gravíssimas, menor o limite: 40, 30, 20.',
    source: 'CTB, art. 261, I',
  },
  {
    id: 'tra-crime',
    topicId: 'transito',
    type: 'true_false',
    assunto: 'Álcool e direção',
    timeLimit: 55,
    question:
      'Julgue o item: a concentração igual ou superior a 6 decigramas de álcool por litro de sangue é uma das formas de constatar o crime de conduzir com a capacidade psicomotora alterada.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O Código também admite a concentração de 0,3 miligrama por litro de ar alveolar e sinais que indiquem a alteração.',
    tip: 'Sangue: 6 decigramas. Ar: 0,3 miligrama.',
    source: 'CTB, art. 306, § 1º',
  },
  {
    id: 'trb-empregado',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Relação de emprego',
    timeLimit: 80,
    question:
      'Assinale a alternativa que NÃO traz um requisito do conceito de empregado previsto no art. 3º da CLT.',
    options: choices(
      'Ser pessoa física.',
      'Prestar serviço de natureza não eventual.',
      'Trabalhar sob dependência do empregador.',
      'Prestar serviço com exclusividade.',
      'Receber salário.',
    ),
    answer: 'D',
    explanation:
      'A lei não exige exclusividade: a pessoa pode ter mais de um emprego. Os outros quatro elementos estão no conceito legal.',
    tip: 'Pessoa física, não eventual, dependente e assalariada.',
    source: 'CLT, art. 3º',
  },
  {
    id: 'trb-extras',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Duração do trabalho',
    timeLimit: 80,
    question:
      'Pela regra geral da CLT, a duração diária do trabalho pode ser acrescida de horas extras em número não excedente de:',
    options: choices(
      '1.',
      '2.',
      '3.',
      '4.',
      '6.',
    ),
    answer: 'B',
    explanation:
      'O art. 59 admite até duas horas extras por dia, por acordo individual, convenção ou acordo coletivo.',
    tip: 'Regra geral: no máximo duas por dia.',
    source: 'CLT, art. 59',
  },
  {
    id: 'trb-interjornada',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Intervalos',
    timeLimit: 80,
    question:
      'Entre duas jornadas de trabalho, a CLT assegura um descanso mínimo de:',
    options: choices(
      '8 horas consecutivas.',
      '10 horas consecutivas.',
      '11 horas consecutivas.',
      '12 horas consecutivas.',
      '24 horas consecutivas.',
    ),
    answer: 'C',
    explanation:
      'O intervalo entre jornadas é de, no mínimo, 11 horas consecutivas. Ele não se confunde com o intervalo para refeição, dentro da mesma jornada.',
    tip: 'Entre um dia e outro de trabalho: 11 horas.',
    source: 'CLT, art. 66',
  },
  {
    id: 'trb-experiencia',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Contrato de trabalho',
    timeLimit: 80,
    question:
      'O contrato de experiência não pode exceder:',
    options: choices(
      '30 dias.',
      '45 dias.',
      '60 dias.',
      '90 dias.',
      '120 dias.',
    ),
    answer: 'D',
    explanation:
      'O limite é de 90 dias. Para os contratos por prazo determinado em geral, a CLT fixa o máximo de 2 anos.',
    tip: 'Experiência: 90 dias. Prazo determinado: até 2 anos.',
    source: 'CLT, art. 445',
  },
  {
    id: 'trb-ferias',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Férias',
    timeLimit: 80,
    question:
      'Com a concordância do empregado, as férias podem ser usufruídas em:',
    options: choices(
      'até três períodos, um deles não inferior a 14 dias corridos.',
      'até três períodos, todos com 10 dias corridos.',
      'até quatro períodos, um deles não inferior a 10 dias corridos.',
      'dois períodos, obrigatoriamente iguais.',
      'quantos períodos as partes combinarem.',
    ),
    answer: 'A',
    explanation:
      'São até três períodos: um não pode ser inferior a 14 dias corridos, e os demais não podem ser inferiores a 5 dias corridos cada um.',
    tip: 'Três partes: uma de 14 ou mais, as outras de 5 ou mais.',
    source: 'CLT, art. 134, § 1º',
  },
  {
    id: 'trb-intervalo',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Intervalos',
    timeLimit: 80,
    question:
      'No trabalho contínuo que excede 6 horas, o intervalo mínimo para repouso ou alimentação previsto no art. 71 da CLT é de:',
    options: choices(
      '10 minutos.',
      '15 minutos.',
      '20 minutos.',
      '45 minutos.',
      '1 hora.',
    ),
    answer: 'E',
    explanation:
      'Acima de 6 horas, o mínimo previsto no artigo é de 1 hora. Os 15 minutos valem quando a duração ultrapassa 4 horas e não excede 6 (B).',
    tip: 'Mais de 6 horas: 1 hora. De 4 a 6: 15 minutos.',
    source: 'CLT, art. 71',
  },
  {
    id: 'trb-justa-causa',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Rescisão',
    timeLimit: 80,
    question:
      'Constitui justa causa para a rescisão do contrato pelo empregador:',
    options: choices(
      'a filiação do empregado a sindicato.',
      'o ato de improbidade.',
      'o pedido de férias.',
      'a ausência por casamento, no prazo legal.',
      'a recusa de serviço alheio ao contrato.',
    ),
    answer: 'B',
    explanation:
      'O ato de improbidade abre a lista do art. 482. A ausência por casamento, no prazo legal, é justificada (D), e a exigência de serviço alheio ao contrato é falta do empregador (E). Filiar-se a sindicato e pedir férias são exercício de direito (A e C).',
    tip: 'Improbidade é a primeira hipótese da lista legal.',
    source: 'CLT, arts. 473, 482 e 483',
  },
  {
    id: 'trb-abono',
    topicId: 'trabalho',
    type: 'multiple_choice',
    assunto: 'Férias',
    timeLimit: 80,
    question:
      'O empregado pode converter em abono pecuniário a seguinte parte do período de férias a que tem direito:',
    options: choices(
      'um décimo.',
      'um quarto.',
      'um terço.',
      'metade.',
      'a totalidade.',
    ),
    answer: 'C',
    explanation:
      'A CLT faculta ao empregado a conversão de 1/3 do período de férias. A maior parte precisa ser de descanso.',
    tip: 'Vende um terço, descansa dois.',
    source: 'CLT, art. 143',
  },
  {
    id: 'ctb-mc-equacao',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Patrimônio',
    timeLimit: 80,
    question:
      'Uma empresa tem ativo de R$ 500 mil e passivo exigível de R$ 320 mil. O patrimônio líquido é de:',
    options: choices(
      'R$ 160 mil.',
      'R$ 180 mil.',
      'R$ 320 mil.',
      'R$ 500 mil.',
      'R$ 820 mil.',
    ),
    answer: 'B',
    explanation:
      'Patrimônio líquido = ativo menos passivo exigível: 500 - 320 = 180. Somar os dois valores (E) é o erro mais comum.',
    tip: 'Bens e direitos, menos obrigações.',
  },
  {
    id: 'ctb-mc-permutativo',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Fatos contábeis',
    timeLimit: 80,
    question:
      'A compra de móveis à vista, sem desconto, é um fato contábil:',
    options: choices(
      'permutativo.',
      'modificativo aumentativo.',
      'modificativo diminutivo.',
      'misto aumentativo.',
      'misto diminutivo.',
    ),
    answer: 'A',
    explanation:
      'Sai dinheiro e entram móveis de igual valor. Há troca entre elementos do ativo, e o patrimônio líquido não muda.',
    tip: 'Troca sem ganho nem perda: permutativo.',
  },
  {
    id: 'ctb-mc-liquidez',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Balanço patrimonial',
    timeLimit: 80,
    question:
      'Segundo a Lei nº 6.404/1976, no ativo do balanço as contas são dispostas em ordem:',
    options: choices(
      'alfabética.',
      'crescente de valor.',
      'crescente do grau de liquidez.',
      'decrescente do grau de liquidez.',
      'cronológica de aquisição.',
    ),
    answer: 'D',
    explanation:
      'A lei manda dispor as contas do ativo em ordem decrescente de grau de liquidez: primeiro o que vira dinheiro mais rápido.',
    tip: 'Caixa no topo, imobilizado mais abaixo.',
    source: 'Lei nº 6.404/1976, art. 178, § 1º',
  },
  {
    id: 'ctb-mc-circulante',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Balanço patrimonial',
    timeLimit: 80,
    question:
      'Uma obrigação da companhia que vence no exercício seguinte é classificada, em regra, no:',
    options: choices(
      'ativo circulante.',
      'ativo realizável a longo prazo.',
      'passivo circulante.',
      'passivo não circulante.',
      'patrimônio líquido.',
    ),
    answer: 'C',
    explanation:
      'Obrigação que vence no exercício seguinte vai para o passivo circulante. Com vencimento em prazo maior, vai para o não circulante (D).',
    tip: 'Vence até o fim do exercício seguinte: circulante.',
    source: 'Lei nº 6.404/1976, art. 180',
  },
  {
    id: 'ctb-mc-competencia',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Regimes contábeis',
    timeLimit: 80,
    question:
      'Uma loja vende e entrega uma mercadoria em novembro e recebe o valor em janeiro. Pelo regime de competência, a receita é reconhecida em:',
    options: choices(
      'janeiro, no recebimento.',
      'dezembro, no encerramento do exercício.',
      'partes iguais, de novembro a janeiro.',
      'fevereiro, após o recebimento.',
      'novembro, na venda com a entrega.',
    ),
    answer: 'E',
    explanation:
      'Na competência, a receita é reconhecida quando a venda se realiza, com a entrega, e não quando o dinheiro entra. Reconhecer no recebimento (A) é regime de caixa.',
    tip: 'Competência olha o fato gerador. Caixa olha o dinheiro.',
  },
  {
    id: 'ctb-mc-imobilizado',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Balanço patrimonial',
    timeLimit: 80,
    question:
      'Um veículo usado nas entregas da empresa, sem previsão de venda, é classificado no:',
    options: choices(
      'estoque.',
      'imobilizado.',
      'intangível.',
      'realizável a longo prazo.',
      'ativo circulante.',
    ),
    answer: 'B',
    explanation:
      'Bens corpóreos destinados à manutenção das atividades da companhia vão para o imobilizado. Seria estoque (A) se a empresa vendesse veículos.',
    tip: 'Corpóreo e de uso: imobilizado.',
    source: 'Lei nº 6.404/1976, art. 179, IV',
  },
  {
    id: 'ctb-mc-misto',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Fatos contábeis',
    timeLimit: 80,
    question:
      'O pagamento de uma dívida com desconto obtido é um fato contábil:',
    options: choices(
      'permutativo.',
      'modificativo diminutivo.',
      'misto diminutivo.',
      'misto aumentativo.',
      'sem efeito no patrimônio.',
    ),
    answer: 'D',
    explanation:
      'Há troca (sai dinheiro e baixa a dívida) e ganho (o desconto), que aumenta o patrimônio líquido. Troca com ganho é fato misto aumentativo.',
    tip: 'Troca mais resultado: misto.',
  },
  {
    id: 'ctb-mc-saldo',
    topicId: 'contabilidade',
    type: 'multiple_choice',
    assunto: 'Contas',
    timeLimit: 80,
    question:
      'Tem saldo de natureza devedora a conta:',
    options: choices(
      'Despesas com Salários.',
      'Fornecedores.',
      'Capital Social.',
      'Receita de Vendas.',
      'Empréstimos a Pagar.',
    ),
    answer: 'A',
    explanation:
      'Contas de ativo e de despesa têm natureza devedora. Passivo (B e E), patrimônio líquido (C) e receita (D) têm natureza credora.',
    tip: 'Ativo e despesa: devedoras. O resto: credoras.',
  },
  {
    id: 'ctb-descoberto',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Patrimônio',
    timeLimit: 55,
    question:
      'Julgue o item: quando o passivo exigível supera o ativo, há passivo a descoberto.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Nessa situação, bens e direitos não cobrem as obrigações, e a situação líquida é negativa.',
    tip: 'Dívida maior que o ativo: descoberto.',
  },
  {
    id: 'ctb-fornecedor',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Fatos contábeis',
    timeLimit: 55,
    question:
      'Julgue o item: pagar um fornecedor com dinheiro do caixa, sem juros nem desconto, reduz o patrimônio líquido.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Ativo e passivo diminuem no mesmo valor. É um fato permutativo, sem efeito no patrimônio líquido.',
    tip: 'Pagar dívida pelo valor exato não muda a riqueza.',
  },
  {
    id: 'ctb-partidas',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Escrituração',
    timeLimit: 55,
    question:
      'Julgue o item: no método das partidas dobradas, o total dos débitos é igual ao total dos créditos.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'Todo lançamento registra débitos e créditos de mesmo valor total.',
    tip: 'Não há débito sem crédito correspondente.',
  },
  {
    id: 'ctb-ativo-natureza',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Contas',
    timeLimit: 55,
    question:
      'Julgue o item: as contas do ativo, como Caixa e Estoques, têm natureza credora.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Contas do ativo têm natureza devedora: aumentam com débito e diminuem com crédito.',
    tip: 'Ativo aumenta a débito.',
  },
  {
    id: 'ctb-caixa',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Regimes contábeis',
    timeLimit: 55,
    question:
      'Julgue o item: no regime de caixa, a receita é reconhecida no momento do recebimento.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O regime de caixa segue a entrada e a saída de dinheiro. O de competência segue o fato que gera a receita ou a despesa.',
    tip: 'Caixa: entrou dinheiro, registrou.',
  },
  {
    id: 'ctb-grupos',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Balanço patrimonial',
    timeLimit: 55,
    question:
      'Julgue o item: segundo a Lei nº 6.404/1976, o ativo divide-se em circulante e não circulante.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O não circulante reúne realizável a longo prazo, investimentos, imobilizado e intangível.',
    tip: 'Dois grupos no ativo, quatro subgrupos no não circulante.',
    source: 'Lei nº 6.404/1976, art. 178, § 1º',
  },
  {
    id: 'ctb-longo',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Balanço patrimonial',
    timeLimit: 55,
    question:
      'Julgue o item: em regra, uma obrigação que vence depois do término do exercício seguinte é classificada no passivo circulante.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Com vencimento em prazo maior que o exercício seguinte, a obrigação vai para o passivo não circulante.',
    tip: 'Prazo maior: não circulante.',
    source: 'Lei nº 6.404/1976, art. 180',
  },
  {
    id: 'ctb-dre',
    topicId: 'contabilidade',
    type: 'true_false',
    assunto: 'Demonstrações contábeis',
    timeLimit: 55,
    question:
      'Julgue o item: a demonstração do resultado do exercício apresenta os bens, os direitos e as obrigações da empresa em determinada data.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Quem mostra a posição patrimonial em uma data é o balanço. A demonstração do resultado apresenta receitas, custos, despesas e o resultado do período.',
    tip: 'Balanço é foto. Resultado é filme.',
    source: 'Lei nº 6.404/1976, art. 178 e 187',
  },
  {
    id: 'eti-censura',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Comissão de Ética',
    timeLimit: 55,
    question:
      'Julgue o item: a pena que a Comissão de Ética pode aplicar ao servidor é a de censura.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O Código de Ética prevê só a censura. Advertência, suspensão e demissão são penalidades disciplinares da Lei nº 8.112/1990.',
    tip: 'Ética: censura. Disciplina: advertência em diante.',
    source: 'Decreto nº 1.171/1994, Anexo, XXII',
  },
  {
    id: 'eti-vida-privada',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Regras deontológicas',
    timeLimit: 55,
    question:
      'Julgue o item: pelo Código de Ética, os fatos da vida privada do servidor não interferem no seu conceito funcional.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'O Código diz o contrário: atos da conduta diária na vida privada podem acrescer ou diminuir o bom conceito na vida funcional.',
    tip: 'A função pública se integra à vida particular.',
    source: 'Decreto nº 1.171/1994, Anexo, VI',
  },
  {
    id: 'eti-honesto',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Regras deontológicas',
    timeLimit: 55,
    question:
      'Julgue o item: segundo o Código de Ética, o servidor deve decidir principalmente entre o honesto e o desonesto, e não só entre o legal e o ilegal.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O elemento ético da conduta não pode ser desprezado: a decisão vai além da legalidade, da conveniência e da oportunidade.',
    tip: 'Legal é o mínimo. Honesto é o principal.',
    source: 'Decreto nº 1.171/1994, Anexo, II',
  },
  {
    id: 'eti-conivente',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Vedações',
    timeLimit: 55,
    question:
      'Julgue o item: por espírito de solidariedade, o servidor pode ser conivente com infração ao Código de Ética cometida por colega.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'A conivência com erro ou infração é vedada expressamente, mesmo em função do espírito de solidariedade.',
    tip: 'Solidariedade não justifica conivência.',
    source: 'Decreto nº 1.171/1994, Anexo, XV, c',
  },
  {
    id: 'eti-abrangencia',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Comissão de Ética',
    timeLimit: 55,
    question:
      'Julgue o item: para a apuração do comprometimento ético, considera-se servidor público também quem presta serviço temporário ao Estado sem retribuição financeira.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'O conceito do Código é amplo: alcança serviços permanentes, temporários ou excepcionais, ainda que sem retribuição financeira.',
    tip: 'Para a ética, o conceito de servidor é o mais amplo.',
    source: 'Decreto nº 1.171/1994, Anexo, XXIV',
  },
  {
    id: 'eti-ordens',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Deveres do servidor',
    timeLimit: 55,
    question:
      'Julgue o item: segundo a Lei nº 8.112/1990, o servidor deve cumprir as ordens superiores, exceto quando manifestamente ilegais.',
    options: trueFalse,
    answer: 'C',
    explanation:
      'É dever previsto no art. 116. A ordem manifestamente ilegal não deve ser cumprida.',
    tip: 'A hierarquia para onde começa a ilegalidade manifesta.',
    source: 'Lei nº 8.112/1990, art. 116, IV',
  },
  {
    id: 'eti-documento',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Deveres do servidor',
    timeLimit: 55,
    question:
      'Julgue o item: o servidor pode retirar documento da repartição sem autorização, desde que o devolva no mesmo dia.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'É proibido retirar documento ou objeto da repartição sem prévia anuência da autoridade competente. A lei não abre exceção para devolução rápida.',
    tip: 'Sem anuência prévia, não sai.',
    source: 'Lei nº 8.112/1990, art. 117, II',
  },
  {
    id: 'eti-verdade',
    topicId: 'etica',
    type: 'true_false',
    assunto: 'Regras deontológicas',
    timeLimit: 55,
    question:
      'Julgue o item: pelo Código de Ética, o servidor pode omitir a verdade quando ela for contrária aos interesses da Administração.',
    options: trueFalse,
    answer: 'E',
    explanation:
      'Toda pessoa tem direito à verdade. O servidor não pode omiti-la ou falseá-la, ainda que contrária aos interesses da Administração.',
    tip: 'Direito à verdade não cede ao interesse do órgão.',
    source: 'Decreto nº 1.171/1994, Anexo, VIII',
  },
]

// As demais questões, em linhas compactas, ficam em data/bank
export const questions: Question[] = [
  ...baseQuestions,
  ...transito,
  ...portugues,
  ...raciocinio,
  ...informatica,
  ...fisica,
  ...etica,
  ...geopolitica,
  ...penal,
  ...legislacaoEspecial,
  ...constitucional,
  ...administrativo,
  ...direitosHumanos,
  ...contabilidade,
  ...previdenciario,
  ...tributario,
  ...administrativoMulti,
  ...constitucionalMulti,
  ...contabilidadeMulti,
  ...informaticaMulti,
  ...penalMulti,
  ...portuguesMulti,
  ...previdenciarioMulti,
  ...processoCivilMulti,
  ...raciocinioMulti,
  ...trabalhoMulti,
  ...tributarioMulti,
  ...auditoria,
  ...civil,
  ...conhecimentosDf,
  ...contabilidadePublica,
  ...contratos,
  ...direitoFinanceiro,
  ...economia,
  ...estatistica,
  ...financeira,
  ...gestao,
  ...informatica2,
  ...legislacaoDf,
  ...legislacaoPf,
  ...aduaneiraMulti,
  ...auditoriaMulti,
  ...civilMulti,
  ...comercioMulti,
  ...dadosMulti,
  ...direitosHumanosMulti,
  ...economiaMulti,
  ...estatisticaMulti,
  ...eticaMulti,
  ...gestaoMulti,
  ...inglesMulti,
  ...judiciarioMulti,
  ...legislacaoPeMulti,
  ...legislacaoTributariaMulti,
  ...lgpdMulti,
  ...processoTrabalhoMulti,
  ...aduaneira2Multi,
  ...auditoria2Multi,
  ...comercio2Multi,
  ...dados2Multi,
  ...legislacaoTributaria2Multi,
  ...previdenciario2Multi,
  ...direitosHumanos2,
  ...etica2,
  ...geopolitica2,
  ...civil2Multi,
  ...direitosHumanos2Multi,
  ...economia2Multi,
  ...estatistica2Multi,
  ...etica2Multi,
  ...gestao2Multi,
  ...ingles2Multi,
  ...judiciario2Multi,
  ...legislacaoPe2Multi,
  ...lgpd2Multi,
  ...processoTrabalho2Multi,
]

const byId = new Map(questions.map((q) => [q.id, q]))

export function questionById(id: string) {
  return byId.get(id)
}
