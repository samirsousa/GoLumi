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
]
