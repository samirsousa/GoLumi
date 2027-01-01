import { itemsOf } from './item.ts'

const item = itemsOf('raciocinio')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const raciocinio = [
  item('rac-001', 'Equações e sistemas', 'C', 'se um pátio tem 20 veículos, entre carros de 4 rodas e motos de 2 rodas, num total de 64 rodas, há 12 carros.', 'c + m = 20 e 4c + 2m = 64. Logo, 2c = 24 e c = 12.', 'Suponha tudo moto: 40 rodas. Sobram 24, 2 por carro.'),
  item('rac-002', 'Equações e sistemas', 'E', 'as raízes da equação x² - 5x + 6 = 0 são 1 e 6.', 'A soma é 5 e o produto é 6: as raízes são 2 e 3.', 'Soma 5, produto 6.'),
  item('rac-003', 'Equações e sistemas', 'C', 'a equação x² + 4x + 5 = 0 não tem raízes reais.', 'O discriminante é 16 - 20 = -4, negativo.', 'Delta negativo: nenhuma raiz real.'),
  item('rac-004', 'Equações e sistemas', 'C', 'se o triplo de um número, somado a 7, é 28, então o número é 7.', '3x + 7 = 28. Logo, 3x = 21 e x = 7.', 'Desfaça a soma, depois a multiplicação.'),
  item('rac-005', 'Funções', 'C', 'na função f(x) = 3x + 2, o valor de f(4) é 14.', 'f(4) = 12 + 2 = 14.', 'Troque o x e calcule.'),
  item('rac-006', 'Funções', 'E', 'a função f(x) = -2x + 10 é crescente.', 'O coeficiente de x é negativo: a função é decrescente.', 'Sinal do x manda.'),
  item('rac-007', 'Funções', 'C', 'a função f(x) = x² - 4x + 3 tem valor mínimo igual a -1.', 'O vértice está em x = 2, e f(2) = 4 - 8 + 3 = -1.', 'Vértice: x = -b / 2a.'),
  item('rac-008', 'Funções', 'E', 'log de 1.000 na base 10 é igual a 100.', '10³ = 1.000. Logo, o logaritmo é 3.', 'Logaritmo é o expoente.'),
  item('rac-009', 'Funções', 'C', 'se uma população dobra a cada 3 horas, em 12 horas ela fica 16 vezes maior.', 'São 4 períodos de 3 horas: 2⁴ = 16.', 'Conte os períodos e eleve o 2.'),
  item('rac-010', 'Razão, proporção e regra de três', 'C', 'se 4 agentes fiscalizam 120 veículos em um turno, 6 agentes no mesmo ritmo fiscalizam 180.', 'Cada agente fiscaliza 30: 6 x 30 = 180.', 'Ache a parte de um.'),
  item('rac-011', 'Razão, proporção e regra de três', 'E', 'se 6 operários fazem uma obra em 10 dias, 12 operários no mesmo ritmo a fazem em 20 dias.', 'Mais operários, menos dias: 60 / 12 = 5 dias.', 'Inversa: dobra um, cai pela metade o outro.'),
  item('rac-012', 'Razão, proporção e regra de três', 'E', 'em um mapa de escala 1:500.000, 4 cm representam 2 km.', '4 x 500.000 = 2.000.000 cm = 20 km.', 'Corte cinco zeros para ir de cm a km.'),
  item('rac-013', 'Razão, proporção e regra de três', 'C', 'se 3 máquinas produzem 90 peças em 2 horas, 5 máquinas iguais produzem 300 peças em 4 horas.', 'Cada máquina faz 15 peças por hora: 5 x 4 x 15 = 300.', 'Uma máquina, uma hora.'),
  item('rac-014', 'Porcentagem e médias', 'C', 'um produto de R$ 200,00 com desconto de 15% passa a custar R$ 170,00.', '15% de 200 é 30: 200 - 30 = 170.', '10% mais 5%.'),
  item('rac-015', 'Porcentagem e médias', 'E', 'um aumento de 20% seguido de desconto de 20% devolve o preço original.', '1,20 x 0,80 = 0,96: o preço cai 4%.', 'Subir e descer igual: sempre perde.'),
  item('rac-016', 'Porcentagem e médias', 'E', 'se as multas caíram de 80 para 60, a redução foi de 20%.', 'A queda de 20 sobre 80 é 25%.', 'Divida pelo valor inicial.'),
  item('rac-017', 'Porcentagem e médias', 'C', 'a média aritmética de 6, 8, 10 e 16 é 10.', 'A soma é 40, dividida por 4.', 'Soma dividida pela quantidade.'),
  item('rac-018', 'Porcentagem e médias', 'E', 'a mediana dos valores 3, 5, 7, 9 e 21 é 9.', 'A mediana é o valor central dos dados ordenados: 7.', 'Mediana é o do meio.'),
  item('rac-019', 'Porcentagem e médias', 'E', 'se todos os valores de um conjunto são somados a 10, o desvio padrão também aumenta 10.', 'A soma de uma constante desloca os dados, mas não muda a dispersão.', 'Somar desloca, não espalha.'),
  item('rac-020', 'Sequências', 'E', 'na progressão aritmética 5, 9, 13, ..., o décimo termo é 45.', 'a10 = 5 + 9 x 4 = 41.', 'Do 1º ao 10º, são 9 saltos.'),
  item('rac-021', 'Sequências', 'E', 'na progressão geométrica 3, 6, 12, ..., o sexto termo é 48.', 'a6 = 3 x 2⁵ = 96.', 'Do 1º ao 6º, são 5 multiplicações.'),
  item('rac-022', 'Sequências', 'C', 'a soma dos números inteiros de 1 a 100 é 5.050.', '(1 + 100) x 100 / 2 = 5.050.', 'Primeiro mais último, vezes metade dos termos.'),
  item('rac-023', 'Contagem e probabilidade', 'C', 'com 5 agentes, é possível formar 10 duplas diferentes.', 'C(5,2) = 5 x 4 / 2 = 10.', 'Dupla sem ordem: divida por 2.'),
  item('rac-024', 'Contagem e probabilidade', 'E', 'uma senha de 3 algarismos distintos pode ser formada de 1.000 maneiras.', '10 x 9 x 8 = 720. São 1.000 quando os algarismos podem se repetir.', 'Distintos: a cada casa, uma opção a menos.'),
  item('rac-025', 'Contagem e probabilidade', 'C', 'em uma urna com 3 bolas pretas e 2 brancas, a probabilidade de retirar uma branca é de 40%.', '2 / 5 = 0,4.', 'Casos bons sobre o total.'),
  item('rac-026', 'Contagem e probabilidade', 'E', 'no lançamento de duas moedas honestas, a probabilidade de sair ao menos uma cara é de 1/2.', 'O único caso contrário é coroa e coroa: 1 - 1/4 = 3/4.', 'Ao menos um: 1 menos nenhum.'),
  item('rac-027', 'Conjuntos e geometria', 'C', 'em um grupo de 50 pessoas, se 30 dirigem carro, 20 pilotam moto e 10 fazem as duas coisas, então 10 não fazem nenhuma.', '30 + 20 - 10 = 40. Restam 10.', 'Some e tire a interseção uma vez.'),
  item('rac-028', 'Conjuntos e geometria', 'E', 'um terreno retangular de 20 m por 15 m tem perímetro de 35 m.', '2 x (20 + 15) = 70 m.', 'Perímetro: soma dos lados.'),
  item('rac-029', 'Conjuntos e geometria', 'E', 'dobrar o lado de um quadrado dobra a sua área.', 'A área fica quatro vezes maior.', 'Lado vezes 2, área vezes 4.'),
  item('rac-030', 'Conjuntos e geometria', 'C', 'um reservatório em forma de cubo com aresta de 2 m comporta 8.000 litros.', 'O volume é 8 m³, e cada m³ tem 1.000 litros.', '1 m³ = 1.000 litros.'),
]
