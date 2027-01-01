import { itemsOf } from './item.ts'

const item = itemsOf('contabilidade-publica')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const contabilidadePublica = [
  item('cpu-ce-001', 'Receita e despesa', 'C', 'o empenho cria para o Estado obrigação de pagamento, pendente ou não de implemento de condição.', 'É o primeiro estágio da execução da despesa.', 'Empenhar é reservar.', 'Lei nº 4.320/1964, art. 58'),
  item('cpu-ce-002', 'Receita e despesa', 'E', 'a despesa pública pode ser realizada sem prévio empenho, se houver urgência comprovada.', 'A lei veda a realização de despesa sem prévio empenho. O que pode ser dispensado, em casos especiais, é a nota de empenho.', 'Dispensa a nota, não o empenho.', 'Lei nº 4.320/1964, art. 60'),
  item('cpu-ce-003', 'Receita e despesa', 'C', 'a liquidação verifica o direito adquirido pelo credor com base em títulos e documentos.', 'Apura-se o que pagar, quanto e a quem.', 'Liquidar: conferir se deve.', 'Lei nº 4.320/1964, art. 63'),
  item('cpu-ce-004', 'Receita e despesa', 'E', 'a ordem natural dos estágios da despesa é liquidação, empenho e pagamento.', 'Primeiro se empenha, depois se liquida e, por fim, se paga.', 'Empenha, liquida, paga.', 'Lei nº 4.320/1964, art. 58 a 64'),
  item('cpu-ce-005', 'Receita e despesa', 'C', 'as despesas empenhadas e não pagas até 31 de dezembro são restos a pagar.', 'Elas se dividem em processadas, já liquidadas, e não processadas.', 'Virou o ano sem pagar: restos.', 'Lei nº 4.320/1964, art. 36'),
  item('cpu-ce-006', 'Receita e despesa', 'E', 'no enfoque orçamentário, pertencem ao exercício as receitas lançadas, ainda que não arrecadadas.', 'Pertencem ao exercício as receitas nele arrecadadas e as despesas nele legalmente empenhadas.', 'Receita arrecadada, despesa empenhada.', 'Lei nº 4.320/1964, art. 35'),
  item('cpu-ce-007', 'Receita e despesa', 'C', 'a receita tributária é classificada como receita corrente.', 'As operações de crédito e a alienação de bens são receitas de capital.', 'Tributo é corrente.', 'Lei nº 4.320/1964, art. 11'),
  item('cpu-ce-008', 'Receita e despesa', 'E', 'a construção de uma escola é despesa corrente do ente público.', 'Obras são investimentos, que integram as despesas de capital.', 'Obra é capital.', 'Lei nº 4.320/1964, art. 12'),
  item('cpu-ce-009', 'Demonstrações', 'C', 'o Balanço Orçamentário confronta as receitas e despesas previstas com as realizadas.', 'Dele se extrai o resultado orçamentário do exercício.', 'Orçamentário: previsto e realizado.', 'Lei nº 4.320/1964, art. 102'),
  item('cpu-ce-010', 'Demonstrações', 'E', 'os recebimentos e pagamentos extraorçamentários aparecem no Balanço Orçamentário.', 'Eles são demonstrados no Balanço Financeiro, junto com os saldos do exercício anterior e do seguinte.', 'Extraorçamentário: Balanço Financeiro.', 'Lei nº 4.320/1964, art. 103'),
  item('cpu-ce-011', 'Demonstrações', 'C', 'a Demonstração das Variações Patrimoniais indica o resultado patrimonial do exercício.', 'Ela evidencia as alterações no patrimônio, resultantes ou não da execução orçamentária.', 'Variações mostram o resultado patrimonial.', 'Lei nº 4.320/1964, art. 104'),
  item('cpu-ce-012', 'Aspectos patrimoniais', 'C', 'no enfoque patrimonial, o setor público reconhece variações pelo regime de competência.', 'O fato é registrado quando ocorre, e não quando o dinheiro entra ou sai.', 'Patrimonial: competência.'),
  item('cpu-ce-013', 'Aspectos patrimoniais', 'E', 'o lançamento de imposto a receber, no enfoque patrimonial, não gera registro contábil até o pagamento pelo contribuinte.', 'O crédito a receber e a variação patrimonial aumentativa são reconhecidos conforme o fato gerador, pela competência.', 'Direito a receber já é ativo.'),
  item('cpu-ce-014', 'Aspectos patrimoniais', 'C', 'as contas de natureza orçamentária e as de natureza patrimonial são registradas em grupos separados no plano de contas do setor público.', 'Há ainda as contas de controle. Os lançamentos fecham dentro da mesma natureza.', 'Cada natureza no seu grupo.'),
  item('cpu-ce-015', 'Aspectos patrimoniais', 'E', 'a inscrição em dívida ativa representa pagamento de dívida pelo ente público.', 'A dívida ativa reúne créditos a favor do ente, vencidos e não pagos por terceiros.', 'Dívida ativa é direito do Estado.'),
]
