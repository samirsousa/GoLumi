import { itemsOf } from './item.ts'

const item = itemsOf('estatistica')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const estatistica = [
  item('est-ce-001', 'Estatística descritiva', 'C', 'em uma distribuição com assimetria positiva, a média tende a ser maior que a mediana.', 'A cauda longa à direita puxa a média para cima.', 'Cauda à direita, média à direita.'),
  item('est-ce-002', 'Estatística descritiva', 'E', 'a mediana dos valores 2, 4, 6 e 100 é igual à média desses valores.', 'A mediana é (4 + 6) ÷ 2 = 5, e a média é 112 ÷ 4 = 28.', 'O valor 100 mexe na média, não na mediana.'),
  item('est-ce-003', 'Estatística descritiva', 'C', 'se todos os valores de um conjunto forem multiplicados por 3, a variância ficará multiplicada por 9.', 'A variância é afetada pelo quadrado da constante. O desvio padrão fica multiplicado por 3.', 'Variância: constante ao quadrado.'),
  item('est-ce-004', 'Estatística descritiva', 'E', 'o desvio padrão de um conjunto pode ser negativo, se a maioria dos valores estiver abaixo da média.', 'O desvio padrão é a raiz quadrada positiva da variância, que nunca é negativa.', 'Desvio padrão nunca é negativo.'),
  item('est-ce-005', 'Estatística descritiva', 'C', 'em um boxplot, a linha no interior da caixa representa a mediana, e a caixa vai do primeiro ao terceiro quartil.', 'A caixa reúne os 50% centrais dos dados.', 'Boxplot: caixa Q1 a Q3, linha na mediana.'),
  item('est-ce-006', 'Probabilidade', 'E', 'dois eventos mutuamente exclusivos, ambos com probabilidade maior que zero, são independentes.', 'Se um ocorre, o outro não pode ocorrer. Logo, a ocorrência de um muda a probabilidade do outro.', 'Exclusivo não é independente.'),
  item('est-ce-007', 'Probabilidade', 'C', 'se P(A) = 0,6, P(B) = 0,5 e P(A e B) = 0,3, a probabilidade de ocorrer A ou B é 0,8.', '0,6 + 0,5 - 0,3 = 0,8.', 'Some e tire o que contou duas vezes.'),
  item('est-ce-008', 'Probabilidade', 'C', 'se 40% das cargas passam pelo posto X, e 5% das que passam por X são irregulares, então 2% do total são cargas irregulares que passaram por X.', '0,40 × 0,05 = 0,02.', 'Probabilidade conjunta: multiplique.'),
  item('est-ce-009', 'Probabilidade', 'E', 'em dois lançamentos de uma moeda honesta, a probabilidade de sair exatamente uma cara é 1/4.', 'Há dois casos favoráveis, cara-coroa e coroa-cara, entre quatro. A probabilidade é 1/2.', 'Conte as duas ordens.'),
  item('est-ce-010', 'Distribuições e amostragem', 'C', 'na distribuição normal, a área sob a curva acima da média é igual a 50%.', 'A curva é simétrica em torno da média.', 'Normal: metade para cada lado.'),
  item('est-ce-011', 'Distribuições e amostragem', 'E', 'pelo teorema central do limite, qualquer amostra grande passa a ter dados individuais com distribuição normal.', 'O teorema trata da distribuição da média amostral, não dos dados individuais.', 'A média fica normal, os dados não.'),
  item('est-ce-012', 'Distribuições e amostragem', 'C', 'quadruplicar o tamanho da amostra reduz à metade o erro padrão da média.', 'O erro padrão é o desvio padrão dividido pela raiz do tamanho da amostra. A raiz de 4 é 2.', 'Erro cai com a raiz de n.'),
  item('est-ce-013', 'Distribuições e amostragem', 'E', 'na distribuição de Poisson, a média é sempre maior que a variância.', 'Na Poisson, média e variância são iguais.', 'Poisson: média igual à variância.'),
  item('est-ce-014', 'Distribuições e amostragem', 'C', 'na binomial com 10 repetições e probabilidade de sucesso 0,2, a média é 2, e a variância é 1,6.', 'Média: 10 × 0,2 = 2. Variância: 10 × 0,2 × 0,8 = 1,6.', 'np e np(1 - p).'),
  item('est-ce-015', 'Distribuições e amostragem', 'E', 'na amostragem sistemática, sorteiam-se todos os elementos da amostra, um a um.', 'Sorteia-se apenas o ponto de partida. Os demais seguem um intervalo fixo.', 'Sistemática: sorteia um e pula.'),
  item('est-ce-016', 'Distribuições e amostragem', 'C', 'se X tem média 5, a variável 2X + 3 tem média 13.', 'A média acompanha a transformação: 2 × 5 + 3 = 13.', 'Média segue a conta.'),
  item('est-ce-017', 'Medidas e gráficos', 'E', 'a moda de um conjunto de dados é sempre única.', 'Pode haver mais de uma moda ou nenhuma.', 'Uma, várias ou nenhuma.'),
  item('est-ce-018', 'Medidas e gráficos', 'C', 'a soma dos desvios dos valores em relação à média é igual a zero.', 'Por isso a variância usa os quadrados dos desvios.', 'Desvios se anulam.'),
  item('est-ce-019', 'Medidas e gráficos', 'C', 'um conjunto em que todos os valores são iguais tem variância zero.', 'Não há dispersão em torno da média.', 'Tudo igual: zero.'),
  item('est-ce-020', 'Medidas e gráficos', 'E', 'somar 5 a todos os valores de um conjunto não altera a sua média.', 'A média aumenta 5. O desvio padrão é que não muda.', 'Média anda junto.'),
  item('est-ce-021', 'Medidas e gráficos', 'C', 'o histograma é adequado para representar a distribuição de uma variável contínua.', 'As barras ficam encostadas e representam intervalos de classe.', 'Contínua: histograma.'),
  item('est-ce-022', 'Medidas e gráficos', 'C', 'a mediana é menos afetada por valores extremos do que a média.', 'Ela depende da posição dos dados, e não do tamanho de cada um.', 'Extremo puxa a média.'),
  item('est-ce-023', 'Probabilidade e inferência', 'E', 'a probabilidade de um evento pode ser maior que 1, se ele for muito provável.', 'Ela varia de 0 a 1. O evento certo tem probabilidade 1.', 'De zero a um.'),
  item('est-ce-024', 'Probabilidade e inferência', 'C', 'ao lançar um dado comum, a probabilidade de sair número maior que 4 é 1/3.', 'São dois resultados, 5 e 6, em seis possíveis.', 'Favoráveis sobre possíveis.'),
  item('est-ce-025', 'Probabilidade e inferência', 'C', 'se P(A) = 0,4 e P(B) = 0,5, com A e B independentes, P(A e B) = 0,2.', 'Na independência, multiplicam-se as probabilidades.', 'Independente: multiplica.'),
  item('est-ce-026', 'Probabilidade e inferência', 'E', 'correlação alta entre duas variáveis prova que uma causa a outra.', 'As duas podem depender de um terceiro fator ou variar juntas por acaso.', 'Correlação não é causa.'),
  item('est-ce-027', 'Probabilidade e inferência', 'C', 'aumentar o nível de confiança, com a mesma amostra, aumenta a largura do intervalo.', 'Para ter mais confiança, aceita-se uma faixa maior.', 'Mais certeza, faixa maior.'),
  item('est-ce-028', 'Probabilidade e inferência', 'E', 'o erro do tipo II é rejeitar uma hipótese nula verdadeira.', 'Esse é o erro do tipo I. O do tipo II é não rejeitar a hipótese nula falsa.', 'Tipo II: deixou passar.'),
  item('est-ce-029', 'Probabilidade e inferência', 'C', 'na distribuição normal padrão, a média é 0, e o desvio padrão é 1.', 'Qualquer normal pode ser convertida nela pela variável z.', 'Padrão: 0 e 1.'),
  item('est-ce-030', 'Probabilidade e inferência', 'E', 'na amostragem estratificada, todos os elementos de um grupo sorteado são pesquisados.', 'Isso descreve a amostragem por conglomerados. Na estratificada, sorteia-se dentro de cada grupo.', 'Estrato: sorteio dentro.'),
]
