import { itemsOf } from './item.ts'

const item = itemsOf('direito-financeiro')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const direitoFinanceiro = [
  item('fin-ce-001', 'Orçamento público', 'C', 'a lei de diretrizes orçamentárias orienta a elaboração da lei orçamentária anual.', 'Ela também traz as metas e prioridades da administração e dispõe sobre alterações na legislação tributária.', 'LDO: ponte entre plano e orçamento.', 'CF, art. 165, § 2º'),
  item('fin-ce-002', 'Orçamento público', 'E', 'a lei orçamentária anual pode conter qualquer matéria de interesse do governo.', 'Ela não conterá dispositivo estranho à previsão da receita e à fixação da despesa, salvo as exceções previstas.', 'Princípio da exclusividade.', 'CF, art. 165, § 8º'),
  item('fin-ce-003', 'Orçamento público', 'C', 'a Constituição veda a realização de despesas que excedam os créditos orçamentários ou adicionais.', 'A vedação alcança também a assunção de obrigações diretas.', 'Sem crédito, sem gasto.', 'CF, art. 167, II'),
  item('fin-ce-004', 'Orçamento público', 'E', 'o plano plurianual vigora por um ano e é elaborado junto com o orçamento.', 'O plano é plurianual: estabelece diretrizes, objetivos e metas para período de quatro anos.', 'PPA: quatro anos.', 'CF, art. 165, § 1º'),
  item('fin-ce-005', 'Orçamento público', 'C', 'os créditos especiais destinam-se a despesas sem dotação orçamentária específica.', 'Os suplementares reforçam dotação que já existe.', 'Suplementar reforça, especial cria.', 'Lei nº 4.320/1964, art. 41'),
  item('fin-ce-006', 'Orçamento público', 'E', 'os créditos extraordinários dependem de lei prévia que os autorize.', 'São abertos por ato do Executivo, com conhecimento imediato do Legislativo, para despesas urgentes e imprevistas.', 'Urgente não espera lei.', 'Lei nº 4.320/1964, art. 44'),
  item('fin-ce-007', 'Responsabilidade fiscal', 'C', 'o limite da despesa total com pessoal dos estados é de 60% da receita corrente líquida.', 'O limite da União é de 50%, e o dos municípios, de 60%.', 'União 50, demais 60.', 'Lei Complementar nº 101/2000, art. 19'),
  item('fin-ce-008', 'Responsabilidade fiscal', 'E', 'a concessão de benefício tributário que reduz a receita dispensa estimativa de impacto, se for aprovada por lei.', 'É preciso estimar o impacto no exercício e nos dois seguintes e atender às demais condições.', 'Renúncia precisa de conta.', 'Lei Complementar nº 101/2000, art. 14'),
  item('fin-ce-009', 'Responsabilidade fiscal', 'C', 'deixar de instituir impostos da sua competência impede o ente de receber transferências voluntárias.', 'A lei trata a instituição e a arrecadação como requisitos da gestão fiscal responsável.', 'Não cobra imposto, não recebe repasse.', 'Lei Complementar nº 101/2000, art. 11'),
  item('fin-ce-010', 'Responsabilidade fiscal', 'E', 'a verificação do limite de despesa com pessoal é feita ao final de cada ano.', 'A verificação ocorre ao final de cada quadrimestre.', 'Pessoal: a cada quatro meses.', 'Lei Complementar nº 101/2000, art. 22'),
  item('fin-ce-011', 'Responsabilidade fiscal', 'C', 'é vedada, em regra, a operação de crédito entre um ente da Federação e outro.', 'A vedação alcança também a novação e o refinanciamento de dívida anterior.', 'Ente não empresta a ente.', 'Lei Complementar nº 101/2000, art. 35'),
  item('fin-ce-012', 'Responsabilidade fiscal', 'C', 'nos últimos dois quadrimestres do mandato, o titular de Poder não pode assumir despesa que não possa ser paga no mandato, sem deixar dinheiro em caixa.', 'A regra evita que a dívida passe ao sucessor sem recursos.', 'Fim de mandato: só com caixa.', 'Lei Complementar nº 101/2000, art. 42'),
]
