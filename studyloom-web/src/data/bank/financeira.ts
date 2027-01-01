import { itemsOf } from './item.ts'

const item = itemsOf('financeira')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const financeira = [
  item('maf-ce-001', 'Juros', 'C', 'um capital de R$ 1.000, a juros simples de 2% ao mês, rende R$ 100 em cinco meses.', '1.000 × 0,02 × 5 = 100.', 'Simples: capital, taxa, tempo.'),
  item('maf-ce-002', 'Juros', 'E', 'um capital de R$ 1.000, a juros compostos de 10% ao mês, resulta em R$ 1.200 após dois meses.', '1.000 × 1,1 × 1,1 = 1.210. O valor 1.200 é o dos juros simples.', 'Composto: juro sobre juro.'),
  item('maf-ce-003', 'Juros', 'C', 'para prazo menor que um período de capitalização, o juro simples rende mais que o composto à mesma taxa.', 'Em exatamente um período, os dois são iguais. Depois dele, o composto rende mais.', 'Antes de um período, ganha o simples.'),
  item('maf-ce-004', 'Taxas', 'E', 'a taxa de 12% ao ano com capitalização mensal equivale a uma taxa efetiva de 12% ao ano.', 'A taxa mensal é 1%, e a efetiva anual é 1,01 elevado a 12, menos 1: cerca de 12,68%.', 'Nominal engana, efetiva mostra.'),
  item('maf-ce-005', 'Taxas', 'C', 'a taxa simples de 24% ao ano é proporcional a 2% ao mês.', '24% dividido por 12 meses são 2%.', 'Proporcional: divida pelo tempo.'),
  item('maf-ce-006', 'Taxas', 'C', 'se um investimento rendeu 10% e a inflação foi de 10%, o ganho real foi nulo.', '(1,10 ÷ 1,10) - 1 = 0.', 'Real: tira a inflação dividindo.'),
  item('maf-ce-007', 'Taxas', 'E', 'dois aumentos seguidos de 20% correspondem a um aumento único de 40%.', '1,2 × 1,2 = 1,44, ou seja, 44%.', 'Percentuais seguidos se multiplicam.'),
  item('maf-ce-008', 'Descontos e amortização', 'C', 'no desconto comercial simples, o desconto é calculado sobre o valor nominal do título.', 'No desconto racional, o cálculo é sobre o valor atual.', 'Comercial: por fora, no nominal.'),
  item('maf-ce-009', 'Descontos e amortização', 'E', 'um título de R$ 5.000, descontado dois meses antes do vencimento a 3% ao mês, desconto comercial simples, tem valor líquido de R$ 4.850.', 'O desconto é 5.000 × 0,03 × 2 = 300. O valor líquido é R$ 4.700.', 'Não esqueça o tempo.'),
  item('maf-ce-010', 'Descontos e amortização', 'C', 'no sistema Price, as prestações são iguais.', 'Os juros diminuem, e a amortização cresce ao longo do tempo.', 'Price: parcela igual.'),
  item('maf-ce-011', 'Descontos e amortização', 'C', 'no Sistema de Amortização Constante, as prestações são decrescentes.', 'A amortização é fixa, e os juros caem com o saldo devedor.', 'SAC: amortização igual, parcela cai.'),
  item('maf-ce-012', 'Descontos e amortização', 'E', 'no SAC, uma dívida de R$ 12.000 em 12 meses, a 1% ao mês, tem a primeira prestação de R$ 1.000.', 'A amortização é R$ 1.000, e os juros do primeiro mês são R$ 120. A prestação é R$ 1.120.', 'SAC: amortização mais juros do saldo.'),
  item('maf-ce-013', 'Porcentagem e juros', 'C', 'um produto de R$ 200 com desconto de 15% passa a custar R$ 170.', '15% de 200 são 30, e 200 − 30 = 170.', 'Tira a porcentagem.'),
  item('maf-ce-014', 'Porcentagem e juros', 'E', 'um preço que sobe 10% e depois cai 10% volta ao valor inicial.', '100 × 1,1 × 0,9 = 99. O preço fica 1% menor.', 'Sobe e cai igual: perde.'),
  item('maf-ce-015', 'Porcentagem e juros', 'C', 'um capital de R$ 2.000, a juros simples de 3% ao mês, gera montante de R$ 2.360 em seis meses.', 'Juros: 2.000 × 0,03 × 6 = 360.', 'Montante: capital mais juros.'),
  item('maf-ce-016', 'Porcentagem e juros', 'E', 'a juros simples de 5% ao mês, um capital dobra em dez meses.', 'Para dobrar, os juros devem somar 100%: 100 ÷ 5 = 20 meses.', 'Dobrar: 100 dividido pela taxa.'),
  item('maf-ce-017', 'Porcentagem e juros', 'C', 'um capital de R$ 10.000, a juros compostos de 2% ao mês, resulta em R$ 10.404 após dois meses.', '10.000 × 1,02 × 1,02 = 10.404.', 'Composto: multiplica duas vezes.'),
  item('maf-ce-018', 'Porcentagem e juros', 'C', 'a taxa composta de 10% ao mês equivale a 21% ao bimestre.', '1,1 × 1,1 = 1,21, o que dá 21%.', 'Equivalente: eleva ao quadrado.'),
  item('maf-ce-019', 'Porcentagem e juros', 'E', 'nos juros compostos, os juros de cada período são calculados sempre sobre o capital inicial.', 'São calculados sobre o montante acumulado. Sobre o capital inicial é o regime simples.', 'Composto: sobre o acumulado.'),
  item('maf-ce-020', 'Porcentagem e juros', 'C', 'a taxa nominal de 24% ao ano, com capitalização mensal, corresponde a 2% efetivos ao mês.', 'A taxa nominal é dividida pelo número de períodos: 24 ÷ 12 = 2.', 'Nominal divide.'),
  item('maf-ce-021', 'Inflação e descontos', 'E', 'um rendimento de 8% com inflação de 5% representa ganho real de exatamente 3%.', 'O ganho real é 1,08 ÷ 1,05 − 1, cerca de 2,86%.', 'Real: divide, não subtrai.'),
  item('maf-ce-022', 'Inflação e descontos', 'C', 'se o salário ficou igual e os preços subiram 25%, o poder de compra caiu 20%.', '1 ÷ 1,25 = 0,80, ou seja, compra 80% do que comprava.', 'Divide pelo índice.'),
  item('maf-ce-023', 'Inflação e descontos', 'C', 'no desconto comercial simples, um título de R$ 1.000, a 4% ao mês, pago três meses antes, tem desconto de R$ 120.', '1.000 × 0,04 × 3 = 120.', 'Nominal vezes taxa vezes tempo.'),
  item('maf-ce-024', 'Inflação e descontos', 'E', 'à mesma taxa e no mesmo prazo, o desconto racional simples é maior que o comercial.', 'O racional incide sobre o valor atual, que é menor, e por isso é menor.', 'Comercial tira mais.'),
  item('maf-ce-025', 'Amortização', 'C', 'no SAC, a amortização é constante, e os juros caem a cada prestação.', 'Como o saldo devedor diminui, os juros também diminuem.', 'SAC: amortização fixa.'),
  item('maf-ce-026', 'Amortização', 'E', 'no sistema Price, a amortização é igual em todas as prestações.', 'Nele, a prestação é constante. A amortização cresce, e os juros diminuem.', 'Price: prestação fixa.'),
  item('maf-ce-027', 'Amortização', 'C', 'no SAC, um empréstimo de R$ 60.000 em 60 meses tem amortização mensal de R$ 1.000.', '60.000 ÷ 60 = 1.000.', 'Divide a dívida pelos meses.'),
  item('maf-ce-028', 'Amortização', 'C', 'no SAC, com saldo devedor de R$ 50.000 e juros de 1% ao mês, os juros da próxima prestação são de R$ 500.', '50.000 × 0,01 = 500.', 'Juros sobre o saldo.'),
  item('maf-ce-029', 'Amortização', 'E', 'à mesma taxa e no mesmo prazo, a primeira prestação do SAC é menor que a do Price.', 'A primeira do SAC é maior. Depois ela diminui até ficar abaixo da do Price.', 'SAC começa mais caro.'),
  item('maf-ce-030', 'Amortização', 'C', 'na sequência de depósitos mensais iguais, o primeiro depósito rende por mais tempo que o último.', 'Por isso cada parcela tem valor final diferente.', 'Entrou antes, rende mais.'),
]
