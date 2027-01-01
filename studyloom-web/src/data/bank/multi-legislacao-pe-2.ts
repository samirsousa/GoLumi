import { choicesOf } from './item.ts'

const multi = choicesOf('legislacao-pe', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const legislacaoPe2Multi = [
  multi('lpe2-m-001', 'Estatuto dos Policiais Civis de Pernambuco', 'B', 'É pena disciplinar prevista no Estatuto dos Policiais Civis:', [
    'o banimento.',
    'a repreensão.',
    'a prestação de serviços à comunidade.',
    'a prisão simples.',
    'a perda da nacionalidade.',
  ], 'O estatuto também prevê multa, suspensão, detenção disciplinar, destituição de função, demissão e cassação de aposentadoria.', 'Leve: repreensão.', 'Lei nº 6.425/1972 (PE), art. 34'),
  multi('lpe2-m-002', 'Estatuto dos Policiais Civis de Pernambuco', 'E', 'Havendo conveniência para o serviço, a suspensão do policial pode ser convertida em:', [
    'licença médica.',
    'aposentadoria.',
    'férias.',
    'remoção definitiva.',
    'multa.',
  ], 'O funcionário continua trabalhando e paga 50% por dia de vencimento.', 'Fica e paga.', 'Lei nº 6.425/1972 (PE), art. 47'),
  multi('lpe2-m-003', 'Estatuto dos Policiais Civis de Pernambuco', 'A', 'A demissão do policial civil é aplicável em caso de:', [
    'abandono do cargo.',
    'elogio recebido.',
    'pedido de férias.',
    'atraso de um dia.',
    'mudança de endereço.',
  ], 'Crime contra a administração pública e insubordinação grave também estão na lista.', 'Abandonou: demissão.', 'Lei nº 6.425/1972 (PE), art. 49, III'),
  multi('lpe2-m-004', 'Estatuto dos Policiais Civis de Pernambuco', 'B', 'Retirar documento da repartição sem autorização é, para o policial civil:', [
    'conduta elogiável.',
    'transgressão disciplinar.',
    'ato de rotina.',
    'direito funcional.',
    'falta apenas civil.',
  ], 'A autorização prévia da autoridade competente é necessária.', 'Documento não sai sem aval.', 'Lei nº 6.425/1972 (PE), art. 31, IX'),
  multi('lpe2-m-005', 'Estatuto dos Policiais Civis de Pernambuco', 'D', 'A função policial, pelo estatuto, fundamenta-se:', [
    'na vitaliciedade.',
    'na eleição dos chefes.',
    'na livre concorrência.',
    'na hierarquia e na disciplina.',
    'na negociação de escalas.',
  ], 'Por isso o descumprimento de ordem legítima é transgressão.', 'Hierarquia e disciplina.', 'Lei nº 6.425/1972 (PE), art. 4º'),
  multi('lpe2-m-006', 'Estatuto dos Policiais Civis de Pernambuco', 'C', 'O policial civil pode participar de sociedade comercial como:', [
    'diretor executivo.',
    'sócio que gerencia o negócio.',
    'cotista ou acionista.',
    'gerente.',
    'administrador.',
  ], 'O estatuto proíbe exercer comércio e gerenciar empresa, mas ressalva acionista, cotista ou comanditário.', 'Investe, não gerencia.', 'Lei nº 6.425/1972 (PE), art. 31, XIII'),
  multi('lpe2-m-007', 'Estatuto dos Policiais Civis de Pernambuco', 'C', 'Na aplicação da pena disciplinar ao policial, considera-se:', [
    'a idade dos colegas.',
    'a cidade de origem do policial.',
    'a natureza e a gravidade da transgressão.',
    'a opinião política do policial.',
    'o número de filhos.',
  ], 'Também pesam os danos ao serviço, a repercussão, os antecedentes e a reincidência.', 'Gravidade, dano e histórico.', 'Lei nº 6.425/1972 (PE), art. 35'),
  multi('lpe2-m-008', 'Estatuto dos Policiais Civis de Pernambuco', 'E', 'Faltar à verdade no exercício da função, por má-fé, é:', [
    'erro escusável.',
    'direito ao silêncio.',
    'prerrogativa do cargo.',
    'estratégia de investigação.',
    'transgressão disciplinar.',
  ], 'A lei exige malícia ou má-fé. O simples engano não se enquadra.', 'Mentir de má-fé é falta.', 'Lei nº 6.425/1972 (PE), art. 31, XIX'),
  multi('lpe2-m-009', 'Estatuto dos Policiais Civis de Pernambuco', 'D', 'A pena de repreensão destina-se às faltas de natureza:', [
    'hedionda.',
    'criminosa.',
    'gravíssima.',
    'leve.',
    'grave.',
  ], 'Ela é sempre escrita e consta do assentamento individual.', 'Leve: repreensão.', 'Lei nº 6.425/1972 (PE), art. 36'),
  multi('lpe2-m-010', 'Estatuto dos servidores de Pernambuco', 'D', 'É dever do servidor de Pernambuco:', [
    'recusar certidões ao cidadão.',
    'ocultar irregularidades do chefe.',
    'fazer campanha na repartição.',
    'guardar sigilo sobre fatos conhecidos em razão do cargo.',
    'aceitar presentes em razão do cargo.',
  ], 'O estatuto também exige assiduidade, pontualidade, discrição e urbanidade.', 'Soube no cargo, guarda.', 'Lei nº 6.123/1968 (PE), art. 193, XII'),
  multi('lpe2-m-011', 'Estatuto dos servidores de Pernambuco', 'A', 'Ao descobrir irregularidade em razão do cargo, o servidor estadual deve:', [
    'comunicá-la à autoridade superior.',
    'resolvê-la por conta própria.',
    'guardar segredo para proteger colegas.',
    'divulgá-la em rede social.',
    'esperar a aposentadoria.',
  ], 'O sigilo funcional não autoriza esconder irregularidade da autoridade.', 'Viu, comunica.', 'Lei nº 6.123/1968 (PE), art. 193, VIII'),
  multi('lpe2-m-012', 'Estatuto dos servidores de Pernambuco', 'A', 'É proibido ao servidor de Pernambuco:', [
    'coagir subordinado com fim político-partidário.',
    'atender com urbanidade.',
    'zelar pelo material.',
    'criticar atos do ponto de vista doutrinário.',
    'ser acionista de empresa.',
  ], 'A crítica doutrinária em trabalho assinado é permitida, assim como ser acionista ou cotista.', 'Chefe não faz campanha com a equipe.', 'Lei nº 6.123/1968 (PE), art. 194, VI'),
  multi('lpe2-m-013', 'Estatuto dos servidores de Pernambuco', 'A', 'O servidor pode atuar como procurador de parente junto a repartição, quando se tratar de:', [
    'benefício previdenciário de cônjuge.',
    'licitação da empresa do irmão.',
    'alvará do próprio comércio.',
    'contrato de um vizinho.',
    'multa de um amigo.',
  ], 'A exceção cobre benefícios, vencimentos e vantagens de cônjuge, companheiro e parentes até o segundo grau.', 'Só benefício da família.', 'Lei nº 6.123/1968 (PE), art. 194, IX'),
  multi('lpe2-m-014', 'Estatuto dos servidores de Pernambuco', 'B', 'Receber comissão em razão do cargo é, para o servidor estadual:', [
    'permitido nas férias.',
    'proibido em qualquer espécie.',
    'facultado aos chefes.',
    'permitido até um salário mínimo.',
    'permitido com recibo.',
  ], 'A proibição inclui propinas, presentes e vantagens de qualquer espécie.', 'Vantagem pelo cargo: não.', 'Lei nº 6.123/1968 (PE), art. 194, XI'),
  multi('lpe2-m-015', 'Estatuto dos servidores de Pernambuco', 'C', 'Um chefe ordena que o servidor destrua provas de um processo. O servidor deve:', [
    'cumprir, por obediência.',
    'cumprir só parte da ordem.',
    'recusar, por ser ilegal.',
    'cumprir e pedir sigilo.',
    'delegar a um estagiário.',
  ], 'O dever de obediência não alcança ordem manifestamente ilegal.', 'Ilegal na cara: não cumpre.', 'Lei nº 6.123/1968 (PE), art. 193, VI'),
  multi('lpe2-m-016', 'Estatuto dos servidores de Pernambuco', 'E', 'Praticar usura em qualquer de suas formas é, pelo estatuto estadual:', [
    'permitido fora do expediente.',
    'permitido entre colegas.',
    'dever do tesoureiro.',
    'assunto sem previsão.',
    'proibido ao funcionário.',
  ], 'Usura é emprestar dinheiro cobrando juros abusivos.', 'Agiotagem, não.', 'Lei nº 6.123/1968 (PE), art. 194, X'),
]
