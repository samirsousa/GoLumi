import { choicesOf } from './item.ts'

const multi = choicesOf('legislacao-pe', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const legislacaoPeMulti = [
  multi('lpe-m-001', 'Constituição de Pernambuco', 'D', 'A Polícia Civil de Pernambuco é dirigida por:', [
    'Promotor de Justiça indicado pelo Tribunal.',
    'qualquer cidadão de livre escolha do Governador.',
    'Oficial da ativa do último posto.',
    'Delegado de Polícia do último nível da carreira.',
    'Perito Criminal eleito pelos servidores.',
  ], 'A direção é de ocupante do último nível da carreira de Delegado.', 'PC é dirigida por delegado de topo.', 'Constituição do Estado de Pernambuco, art. 103'),
  multi('lpe-m-002', 'Constituição de Pernambuco', 'B', 'A apuração de infrações penais pela Polícia Civil de Pernambuco não inclui as:', [
    'patrimoniais.',
    'militares.',
    'contra a vida.',
    'contra a honra.',
    'de trânsito.',
  ], 'A Constituição estadual ressalva as infrações penais militares e a competência da União.', 'Crime militar fica fora.', 'Constituição do Estado de Pernambuco, art. 103, I'),
  multi('lpe-m-003', 'Constituição de Pernambuco', 'A', 'A segurança dos estabelecimentos penais do estado cabe à:', [
    'Polícia Penal.',
    'Guarda Municipal.',
    'Polícia Militar.',
    'Polícia Federal.',
    'Polícia Civil.',
  ], 'A Polícia Penal vincula-se ao órgão administrador do sistema penal.', 'Presídio: Polícia Penal.', 'Constituição do Estado de Pernambuco, art. 104'),
  multi('lpe-m-004', 'Constituição de Pernambuco', 'B', 'A polícia ostensiva e a preservação da ordem pública cabem, em Pernambuco:', [
    'à perícia oficial.',
    'à Polícia Militar.',
    'ao Corpo de Bombeiros Militar.',
    'à Polícia Penal.',
    'à Polícia Civil.',
  ], 'O Corpo de Bombeiros executa as atividades de defesa civil, e a Polícia Civil investiga.', 'Farda na rua: PM.', 'Constituição do Estado de Pernambuco, art. 105'),
  multi('lpe-m-005', 'Constituição de Pernambuco', 'D', 'Os estatutos da Polícia Civil e da Polícia Militar de Pernambuco têm por princípio:', [
    'a vitaliciedade.',
    'a autonomia financeira.',
    'a eleição e a rotatividade.',
    'a hierarquia e a disciplina.',
    'a negociação coletiva.',
  ], 'O mesmo princípio vale para o Corpo de Bombeiros Militar e a Polícia Penal.', 'Polícia: hierarquia e disciplina.', 'Constituição do Estado de Pernambuco, art. 102'),
  multi('lpe-m-006', 'Estatuto dos Policiais Civis', 'C', 'Nos pontos que o Estatuto dos Policiais Civis não disciplina, aplica-se ao policial:', [
    'a Lei nº 8.112/1990, dos servidores da União.',
    'o Estatuto dos Militares das Forças Armadas.',
    'o Estatuto dos Funcionários Públicos do Estado.',
    'a Consolidação das Leis do Trabalho.',
    'o regulamento da Polícia Militar.',
  ], 'A Lei nº 6.123/1968 vale como regra geral para os servidores civis do Estado.', 'Faltou regra: Lei 6.123.', 'Lei Estadual (PE) nº 6.425/1972, art. 2º, parágrafo único'),
  multi('lpe-m-007', 'Estatuto dos Policiais Civis', 'B', 'Pelo estatuto, a pena de suspensão do policial civil não excederá de:', [
    '15 dias.',
    '30 dias.',
    '60 dias.',
    '90 dias.',
    '120 dias.',
  ], 'Ela se aplica à falta grave ou à reincidência em falta de qualquer natureza.', 'Suspensão: até 30.', 'Lei Estadual (PE) nº 6.425/1972, art. 37'),
  multi('lpe-m-008', 'Estatuto dos Policiais Civis', 'C', 'A pena de repreensão ao policial civil é aplicada:', [
    'apenas em público.',
    'somente pelo Governador.',
    'sempre por escrito.',
    'sempre verbalmente.',
    'somente após ação penal.',
  ], 'Ela consta do assentamento individual e destina-se a faltas de natureza leve.', 'Repreensão deixa papel.', 'Lei Estadual (PE) nº 6.425/1972, art. 36'),
  multi('lpe-m-009', 'Estatuto dos Policiais Civis', 'C', 'As responsabilidades civil, penal e administrativa do policial civil são:', [
    'excludentes entre si.',
    'alternativas, à escolha do policial.',
    'independentes entre si e cumuláveis.',
    'condicionadas à esfera penal.',
    'limitadas à esfera administrativa.',
  ], 'O mesmo fato pode gerar sanções nas três instâncias.', 'Três instâncias, cada uma no seu passo.', 'Lei Estadual (PE) nº 6.425/1972, art. 33'),
  multi('lpe-m-010', 'Estatuto dos Policiais Civis', 'B', 'Cometer a transgressão em concurso com dois ou mais funcionários é, para o estatuto:', [
    'fato irrelevante.',
    'causa agravante.',
    'causa atenuante.',
    'motivo de absolvição.',
    'caso de perdão automático.',
  ], 'A lei considera ainda a natureza da falta, os danos, a repercussão, os antecedentes e a reincidência.', 'Em grupo é pior.', 'Lei Estadual (PE) nº 6.425/1972, art. 35, parágrafo único'),
  multi('lpe-m-011', 'Estatuto dos Funcionários do Estado', 'C', 'O estágio probatório do servidor efetivo de Pernambuco dura:', [
    '1 ano.',
    '2 anos.',
    '3 anos.',
    '4 anos.',
    '5 anos.',
  ], 'Apuram-se idoneidade moral, assiduidade, disciplina e eficiência.', 'Estágio: 3 anos.', 'Lei Estadual (PE) nº 6.123/1968, art. 43'),
  multi('lpe-m-012', 'Estatuto dos Funcionários do Estado', 'E', 'O servidor deve obedecer às ordens superiores, exceto quando:', [
    'dirigidas a mais de um servidor.',
    'dadas fora do horário.',
    'contrárias à sua opinião.',
    'dadas por escrito.',
    'manifestamente ilegais.',
  ], 'Obedecer é dever, mas ninguém é obrigado a cumprir ordem claramente contrária à lei.', 'Ordem ilegal não se cumpre.', 'Lei Estadual (PE) nº 6.123/1968, art. 193, VI'),
  multi('lpe-m-013', 'Estatuto dos Funcionários do Estado', 'A', 'Em Pernambuco, prescrevem em cinco anos as faltas sujeitas à pena de:', [
    'demissão.',
    'multa de trânsito.',
    'repreensão.',
    'advertência verbal.',
    'suspensão.',
  ], 'A repreensão prescreve em um ano, e a suspensão, em dois.', 'Um, dois e cinco anos.', 'Lei Estadual (PE) nº 6.123/1968, art. 209, III'),
  multi('lpe-m-014', 'Carreira policial', 'E', 'O ingresso nos cargos da Polícia Civil de Pernambuco ocorre por concurso em duas etapas, sendo a segunda:', [
    'o estágio em outro estado.',
    'a entrevista com o Governador.',
    'a eleição entre os aprovados.',
    'a prova de títulos.',
    'o curso de formação.',
  ], 'A primeira etapa é de provas ou de provas e títulos. As duas são eliminatórias e classificatórias.', 'Prova, depois formação.', 'Lei Complementar Estadual (PE) nº 137/2008, art. 10, § 1º'),
]
