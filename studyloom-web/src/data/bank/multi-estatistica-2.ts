import { choicesOf } from './item.ts'

const multi = choicesOf('estatistica', 120)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const estatistica2Multi = [
  multi('est2-m-001', 'Medidas de posição e dispersão', 'B', 'Os salários de quatro servidores são R$ 2.000, R$ 3.000, R$ 3.000 e R$ 8.000. A moda é:', [
    'R$ 2.000',
    'R$ 3.000',
    'R$ 4.000',
    'R$ 5.000',
    'R$ 8.000',
  ], 'O valor que mais se repete é R$ 3.000. A média seria R$ 4.000.', 'Moda: o que mais aparece.'),
  multi('est2-m-002', 'Medidas de posição e dispersão', 'C', 'Um conjunto tem valor mínimo 12 e valor máximo 47. A amplitude total é:', [
    '12',
    '29,5',
    '35',
    '47',
    '59',
  ], 'Amplitude = 47 − 12 = 35.', 'Maior menos menor.'),
  multi('est2-m-003', 'Medidas de posição e dispersão', 'C', 'Os valores 10, 20, 30 e 40 têm mediana igual a:', [
    '15',
    '20',
    '25',
    '30',
    '35',
  ], 'Com número par de dados, a mediana é a média dos dois centrais: (20 + 30) ÷ 2 = 25.', 'Par: média dos dois do meio.'),
  multi('est2-m-004', 'Medidas de posição e dispersão', 'A', 'A variância de um conjunto é 49. O desvio padrão é:', [
    '7',
    '14',
    '24,5',
    '49',
    '98',
  ], 'O desvio padrão é a raiz quadrada da variância: √49 = 7.', 'Desvio: raiz da variância.'),
  multi('est2-m-005', 'Medidas de posição e dispersão', 'C', 'Todos os valores de um conjunto são multiplicados por 4. O desvio padrão fica:', [
    'dividido por 4.',
    'multiplicado por 2.',
    'multiplicado por 4.',
    'multiplicado por 16.',
    'inalterado.',
  ], 'A multiplicação afeta o desvio na mesma proporção. A variância é que fica multiplicada por 16.', 'Desvio acompanha o fator.'),
  multi('est2-m-006', 'Medidas de posição e dispersão', 'B', 'O primeiro quartil de um conjunto é o valor que deixa abaixo de si, aproximadamente:', [
    '10% dos dados',
    '25% dos dados',
    '50% dos dados',
    '75% dos dados',
    '90% dos dados',
  ], 'O segundo quartil é a mediana, com 50%, e o terceiro deixa 75%.', 'Quartil: de 25 em 25.'),
  multi('est2-m-007', 'Medidas de posição e dispersão', 'C', 'Uma nota tem peso 3 e vale 8. Outra tem peso 2 e vale 6. A média ponderada é:', [
    '6,8',
    '7,0',
    '7,2',
    '7,4',
    '7,5',
  ], '(3 × 8 + 2 × 6) ÷ 5 = 36 ÷ 5 = 7,2.', 'Multiplica pelo peso e divide pela soma dos pesos.'),
  multi('est2-m-008', 'Probabilidade', 'C', 'Em um grupo de 50 pessoas, 20 falam inglês, 15 falam espanhol e 5 falam os dois. Quantas não falam nenhum deles?', [
    '10',
    '15',
    '20',
    '25',
    '30',
  ], 'Falam ao menos um: 20 + 15 − 5 = 30. Restam 50 − 30 = 20.', 'Soma e tira a repetição.'),
  multi('est2-m-009', 'Probabilidade', 'E', 'A probabilidade de uma carga ser inspecionada é 0,15. A de não ser inspecionada é:', [
    '0,15',
    '0,30',
    '0,65',
    '0,75',
    '0,85',
  ], 'As probabilidades de eventos complementares somam 1: 1 − 0,15 = 0,85.', 'Complementar: 1 menos.'),
  multi('est2-m-010', 'Probabilidade', 'C', 'Lançam-se dois dados comuns. A probabilidade de a soma ser 7 é:', [
    '1/12',
    '1/9',
    '1/6',
    '1/4',
    '1/3',
  ], 'São 6 pares favoráveis em 36 possíveis: 6/36 = 1/6.', 'Seis pares dão 7.'),
  multi('est2-m-011', 'Probabilidade', 'D', 'Em uma caixa há 3 peças com defeito e 7 boas. Retira-se uma ao acaso. A chance de ser boa é:', [
    '30%',
    '43%',
    '50%',
    '70%',
    '77%',
  ], 'São 7 boas em 10 peças: 7/10 = 70%.', 'Boas sobre o total.'),
  multi('est2-m-012', 'Probabilidade', 'B', 'De um lote, 60% vêm da fábrica A, com 2% de defeito, e 40% da fábrica B, com 5% de defeito. A probabilidade de uma peça ter defeito é:', [
    '2,0%',
    '3,2%',
    '3,5%',
    '5,0%',
    '7,0%',
  ], '0,6 × 2% + 0,4 × 5% = 1,2% + 2% = 3,2%.', 'Pondera pela origem.'),
  multi('est2-m-013', 'Amostragem e inferência', 'E', 'Sorteia-se um servidor entre os 10 primeiros da lista e, depois, escolhe-se sempre o décimo seguinte. A amostragem é:', [
    'estratificada.',
    'por cotas.',
    'por conveniência.',
    'por conglomerados.',
    'sistemática.',
  ], 'Há um início sorteado e um intervalo fixo de seleção.', 'Pulo fixo: sistemática.'),
  multi('est2-m-014', 'Amostragem e inferência', 'B', 'Sorteiam-se algumas escolas e entrevistam-se todos os alunos delas. A amostragem é:', [
    'estratificada.',
    'por conglomerados.',
    'por conveniência.',
    'sistemática.',
    'aleatória simples de alunos.',
  ], 'O sorteio é de grupos inteiros, e não de pessoas. Na estratificada, sorteia-se dentro de cada grupo.', 'Grupo inteiro: conglomerado.'),
  multi('est2-m-015', 'Amostragem e inferência', 'B', 'Rejeitar a hipótese nula quando ela é verdadeira é o erro:', [
    'de arredondamento.',
    'do tipo I.',
    'de cobertura.',
    'do tipo II.',
    'amostral padrão.',
  ], 'O erro do tipo II é não rejeitar a hipótese nula quando ela é falsa.', 'Tipo I: rejeitou a verdade.'),
  multi('est2-m-016', 'Amostragem e inferência', 'D', 'Dois índices têm correlação linear igual a −0,9. Isso indica relação:', [
    'fraca e inversa.',
    'fraca e direta.',
    'inexistente.',
    'forte e inversa.',
    'forte e direta.',
  ], 'O sinal negativo mostra que um sobe quando o outro desce. Perto de 1, em módulo, a relação é forte.', 'Sinal dá o sentido, módulo dá a força.'),
]
