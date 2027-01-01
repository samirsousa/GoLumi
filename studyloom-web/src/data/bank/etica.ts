import { itemsOf } from './item.ts'

const item = itemsOf('etica')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const etica = [
  item('eti-001', 'Ética e moral', 'C', 'em sentido filosófico, a ética reflete sobre a moral e busca fundamentar as normas de conduta.', 'A moral reúne os costumes e as regras de um grupo em certo tempo e lugar.', 'Moral é a regra. Ética pensa a regra.'),
  item('eti-002', 'Ética e moral', 'E', 'toda conduta legal é necessariamente ética.', 'Um ato pode cumprir a lei e ainda contrariar princípios éticos.', 'Legal não basta para ser ético.'),
  item('eti-003', 'Ética e moral', 'E', 'a moral é a mesma em todas as sociedades e épocas.', 'A moral varia. Costumes mudam com o tempo e o lugar.', 'Costume muda.'),
  item('eti-004', 'Princípios e nepotismo', 'C', 'a moralidade é princípio expresso da Administração Pública na Constituição.', 'Os cinco são legalidade, impessoalidade, moralidade, publicidade e eficiência.', 'LIMPE.', 'Constituição, art. 37'),
  item('eti-005', 'Princípios e nepotismo', 'E', 'nomear cônjuge para cargo em comissão de assessoramento no próprio gabinete é permitido, se ele tiver boa qualificação.', 'A prática é nepotismo e viola a Constituição, segundo a Súmula Vinculante nº 13.', 'Qualificação não afasta o nepotismo.', 'Súmula Vinculante nº 13 do STF'),
  item('eti-006', 'Princípios e nepotismo', 'C', 'manter conduta compatível com a moralidade administrativa é dever do servidor federal.', 'O dever está expresso na Lei nº 8.112/1990.', 'Moralidade é dever funcional.', 'Lei nº 8.112/1990, art. 116, IX'),
  item('eti-007', 'Código de Ética', 'C', 'o Decreto nº 1.171/1994 aplica-se ao servidor público civil do Poder Executivo federal.', 'É o alcance definido no próprio nome do Código.', 'Civil, Executivo, federal.', 'Decreto nº 1.171/1994'),
  item('eti-008', 'Código de Ética', 'E', 'a Comissão de Ética pode aplicar ao servidor a pena de suspensão.', 'A pena aplicável pela Comissão é a censura.', 'Comissão de Ética só censura.', 'Decreto nº 1.171/1994, Anexo, XXII'),
  item('eti-009', 'Acesso à informação', 'C', 'quem pede informação pública não precisa explicar o motivo do pedido.', 'A lei veda exigências sobre os motivos do pedido de informação de interesse público.', 'Pediu? Não precisa dizer por quê.', 'Lei nº 12.527/2011, art. 10, § 3º'),
  item('eti-010', 'Acesso à informação', 'E', 'não sendo possível o acesso imediato, o órgão tem 30 dias, prorrogáveis por mais 30, para responder ao pedido.', 'O prazo é de 20 dias, prorrogável por mais 10, com justificativa.', '20 + 10.', 'Lei nº 12.527/2011, art. 11'),
  item('eti-011', 'Acesso à informação', 'C', 'a divulgação de informações de interesse coletivo, sem necessidade de pedido, é dever dos órgãos públicos.', 'É a transparência ativa. A passiva atende a um pedido.', 'Ativa: sem pedir.', 'Lei nº 12.527/2011, art. 8º'),
  item('eti-012', 'Acesso à informação', 'E', 'a informação classificada como secreta pode ter acesso restrito por até 25 anos.', 'São 25 anos para a ultrassecreta, 15 para a secreta e 5 para a reservada.', '25, 15, 5.', 'Lei nº 12.527/2011, art. 24, § 1º'),
  item('eti-013', 'Acesso à informação', 'C', 'o interessado pode recorrer da negativa de acesso no prazo de 10 dias a contar da ciência.', 'O recurso vai à autoridade hierarquicamente superior, que se manifesta em 5 dias.', 'Recorre em 10, decide em 5.', 'Lei nº 12.527/2011, art. 15'),
  item('eti-014', 'Acesso à informação', 'E', 'informações sobre violação de direitos humanos por agentes públicos podem ter o acesso restrito.', 'A lei proíbe a restrição de acesso nesse caso.', 'Violação de direitos humanos não tem sigilo.', 'Lei nº 12.527/2011, art. 21, parágrafo único'),
  item('eti-015', 'Acesso à informação', 'C', 'o serviço de busca e de fornecimento de informação é gratuito, mas pode ser cobrado o custo da reprodução de documentos.', 'A cobrança se limita ao ressarcimento dos custos.', 'Buscar é grátis. Copiar pode custar.', 'Lei nº 12.527/2011, art. 12'),
  item('eti-016', 'Acesso à informação', 'E', 'a informação pessoal relativa à intimidade fica restrita pelo prazo máximo de 50 anos.', 'O prazo máximo é de 100 anos, contados da produção.', 'Intimidade: 100 anos.', 'Lei nº 12.527/2011, art. 31, § 1º, I'),
]
