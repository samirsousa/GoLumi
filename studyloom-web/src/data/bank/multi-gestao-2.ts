import { choicesOf } from './item.ts'

const multi = choicesOf('gestao', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const gestao2Multi = [
  multi('ges2-m-001', 'Administração geral', 'D', 'A estrutura em que cada subordinado responde a um único chefe é a:', [
    'matricial.',
    'por projetos.',
    'virtual.',
    'linear.',
    'em rede.',
  ], 'Ela segue a unidade de comando. Na matricial, há dois chefes.', 'Um chefe só: linear.'),
  multi('ges2-m-002', 'Administração geral', 'B', 'Agrupar setores por região atendida é departamentalização:', [
    'por cliente.',
    'geográfica.',
    'por processo.',
    'por produto.',
    'funcional.',
  ], 'O critério é o território em que a organização atua.', 'Região: geográfica.'),
  multi('ges2-m-003', 'Administração geral', 'B', 'Transferir a um subordinado a autoridade para decidir, mantendo a responsabilidade pelo resultado, é:', [
    'terceirizar.',
    'delegar.',
    'demitir.',
    'avocar.',
    'centralizar.',
  ], 'Avocar é o contrário: o chefe chama para si a decisão do subordinado.', 'Delega a tarefa, responde junto.'),
  multi('ges2-m-004', 'Administração geral', 'A', 'O nível de planejamento que cuida das tarefas diárias é o:', [
    'operacional.',
    'tático.',
    'global.',
    'institucional.',
    'estratégico.',
  ], 'O estratégico olha o longo prazo, e o tático, cada departamento.', 'Dia a dia: operacional.'),
  multi('ges2-m-005', 'Administração geral', 'A', 'Uma frase diz o motivo de existir da organização. Ela descreve a:', [
    'missão.',
    'ameaça.',
    'meta.',
    'visão.',
    'tática.',
  ], 'A visão trata do futuro desejado. A missão, da razão de ser.', 'Por que existe: missão.'),
  multi('ges2-m-006', 'Administração geral', 'D', 'Na pirâmide de Maslow, as necessidades da base são as:', [
    'de segurança.',
    'de autorrealização.',
    'de estima.',
    'fisiológicas.',
    'sociais.',
  ], 'Depois delas vêm segurança, sociais, estima e autorrealização.', 'Base: comer e dormir.'),
  multi('ges2-m-007', 'Administração geral', 'C', 'Para McGregor, o gestor que acredita que as pessoas evitam o trabalho adota a teoria:', [
    'da expectativa.',
    'Z.',
    'X.',
    'Y.',
    'da equidade.',
  ], 'A teoria Y supõe que as pessoas gostam de contribuir e assumem responsabilidade.', 'X: desconfia.'),
  multi('ges2-m-008', 'Gestão de pessoas e qualidade', 'B', 'Preencher a vaga com alguém que já trabalha na organização é recrutamento:', [
    'misto.',
    'interno.',
    'externo.',
    'aberto.',
    'virtual.',
  ], 'Ele motiva a equipe, mas traz menos ideias de fora.', 'De dentro: interno.'),
  multi('ges2-m-009', 'Gestão de pessoas e qualidade', 'E', 'Ao avaliar, o chefe considera só os fatos da última semana. O erro é de:', [
    'tendência central.',
    'contraste.',
    'halo.',
    'leniência.',
    'recenticidade.',
  ], 'O período inteiro deveria ser considerado.', 'Só lembra do recente.'),
  multi('ges2-m-010', 'Gestão de pessoas e qualidade', 'A', 'No método 5W2H, a pergunta "how much" trata:', [
    'do custo.',
    'do responsável.',
    'do motivo.',
    'do local.',
    'do prazo.',
  ], '"When" é o prazo, "where", o local, "who", o responsável, e "why", o motivo.', 'How much: quanto custa.'),
  multi('ges2-m-011', 'Gestão de pessoas e qualidade', 'E', 'O gráfico que ordena as causas por frequência, da maior para a menor, é o de:', [
    'Ishikawa.',
    'controle.',
    'dispersão.',
    'Gantt.',
    'Pareto.',
  ], 'O Ishikawa organiza causas em espinha de peixe, sem ordenar por frequência.', 'Maior primeiro: Pareto.'),
  multi('ges2-m-012', 'Gestão de pessoas e qualidade', 'C', 'O cronograma em barras das atividades de um projeto é o gráfico de:', [
    'Pareto.',
    'radar.',
    'Gantt.',
    'Ishikawa.',
    'setores.',
  ], 'Ele mostra o início, a duração e o fim de cada atividade.', 'Barras no tempo: Gantt.'),
  multi('ges2-m-013', 'Administração pública', 'E', 'Medir se a política pública mudou a realidade da população é avaliar a:', [
    'economicidade.',
    'legalidade.',
    'hierarquia.',
    'eficiência.',
    'efetividade.',
  ], 'A eficácia mede o alcance da meta. A efetividade, o impacto.', 'Mudou a vida: efetividade.'),
  multi('ges2-m-014', 'Administração pública', 'D', 'Mérito, formalismo e impessoalidade são marcas do modelo:', [
    'contingencial.',
    'gerencial.',
    'patrimonialista.',
    'burocrático.',
    'liberal.',
  ], 'Ele surgiu para combater o uso privado do Estado.', 'Regra e mérito: burocrático.'),
  multi('ges2-m-015', 'Administração pública', 'C', 'Nos mecanismos de governança do Decreto nº 9.203/2017, avaliar e monitorar riscos faz parte:', [
    'da licitação.',
    'da estratégia.',
    'do controle.',
    'da liderança.',
    'da arrecadação.',
  ], 'O controle reúne processos para mitigar riscos e alcançar os objetivos com integridade.', 'Mitigar riscos: controle.', 'Decreto nº 9.203/2017, art. 5º, III'),
]
