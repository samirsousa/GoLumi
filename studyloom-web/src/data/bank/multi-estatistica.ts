import { choicesOf } from './item.ts'

const multi = choicesOf('estatistica', 120)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const estatisticaMulti = [
  multi('est-m-001', 'Medidas de posição', 'C', 'As idades de cinco servidores são 24, 30, 30, 36 e 50 anos. A média aritmética das idades é de:', [
    '30 anos.',
    '32 anos.',
    '34 anos.',
    '36 anos.',
    '38 anos.',
  ], 'A soma é 170, e 170 dividido por 5 é 34. O valor 30 é a mediana e a moda.', 'Média: soma dividida pela quantidade.'),
  multi('est-m-002', 'Medidas de posição', 'C', 'O número de ocorrências em sete dias foi 3, 9, 4, 7, 5, 12 e 7. A mediana é:', [
    '5',
    '6',
    '7',
    '9',
    '12',
  ], 'Em ordem, os dados são 3, 4, 5, 7, 7, 9 e 12. O quarto valor, no centro, é 7.', 'Ordene antes de achar a mediana.'),
  multi('est-m-003', 'Medidas de posição', 'A', 'Em um conjunto de salários, um único valor muito alto é incluído. A medida que mais sofre o efeito desse valor é a:', [
    'média.',
    'mediana.',
    'frequência modal.',
    'classe mediana.',
    'moda.',
  ], 'A média usa todos os valores. A mediana depende da posição, e a moda, da repetição.', 'Valor extremo puxa a média.'),
  multi('est-m-004', 'Medidas de posição', 'C', 'Uma turma de 20 alunos teve média 6, e outra, de 30 alunos, teve média 8. A média das duas turmas juntas é:', [
    '6,8',
    '7,0',
    '7,2',
    '7,4',
    '7,5',
  ], '(20 × 6 + 30 × 8) ÷ 50 = 360 ÷ 50 = 7,2. A média simples, 7, ignora o tamanho das turmas.', 'Grupos diferentes pedem média ponderada.'),
  multi('est-m-005', 'Medidas de dispersão', 'A', 'Se todos os valores de um conjunto forem aumentados em 10 unidades, o desvio padrão:', [
    'não se altera.',
    'aumenta 100 unidades.',
    'é multiplicado pela raiz de 10.',
    'é multiplicado por 10.',
    'aumenta 10 unidades.',
  ], 'Somar uma constante desloca todos os dados, mas mantém as distâncias até a média.', 'Somar desloca. Multiplicar espalha.'),
  multi('est-m-006', 'Medidas de dispersão', 'C', 'A variância dos dados 2, 4 e 6, tratados como população, é igual a:', [
    '1',
    '2',
    '8/3',
    '4',
    '8',
  ], 'A média é 4, e os quadrados dos desvios são 4, 0 e 4. A soma é 8, dividida por 3. Dividir por 2 seria a variância amostral.', 'População divide por n. Amostra, por n - 1.'),
  multi('est-m-007', 'Medidas de dispersão', 'C', 'Um conjunto tem média 50 e desvio padrão 10. O coeficiente de variação é de:', [
    '5%',
    '10%',
    '20%',
    '40%',
    '50%',
  ], 'O coeficiente é o desvio padrão dividido pela média: 10 ÷ 50 = 0,20.', 'Coeficiente de variação: desvio sobre média.'),
  multi('est-m-008', 'Probabilidade', 'B', 'Uma urna tem 4 bolas azuis e 6 vermelhas. Retiram-se duas bolas, sem reposição. A probabilidade de as duas serem azuis é:', [
    '1/10',
    '2/15',
    '4/25',
    '1/5',
    '2/5',
  ], '4/10 × 3/9 = 12/90 = 2/15. O valor 4/25 seria o resultado com reposição.', 'Sem reposição, o total diminui.'),
  multi('est-m-009', 'Probabilidade', 'A', 'Dois eventos independentes têm probabilidades 0,3 e 0,5. A probabilidade de os dois ocorrerem é:', [
    '0,15',
    '0,20',
    '0,35',
    '0,65',
    '0,80',
  ], 'Em eventos independentes, multiplicam-se as probabilidades: 0,3 × 0,5. O valor 0,65 é a probabilidade de ocorrer pelo menos um.', 'Independentes: multiplique.'),
  multi('est-m-010', 'Probabilidade', 'C', 'Lança-se um dado comum e sabe-se que saiu número par. A probabilidade de ter saído o número 6 é:', [
    '1/6',
    '1/4',
    '1/3',
    '1/2',
    '2/3',
  ], 'Com a informação, restam três resultados possíveis: 2, 4 e 6. Um deles interessa.', 'A condição reduz os casos possíveis.'),
  multi('est-m-011', 'Probabilidade', 'E', 'Uma moeda honesta é lançada três vezes. A probabilidade de sair pelo menos uma cara é:', [
    '1/8',
    '3/8',
    '1/2',
    '3/4',
    '7/8',
  ], 'O contrário de pelo menos uma cara é sair coroa nas três: 1/8. Logo, 1 - 1/8 = 7/8.', 'Pelo menos um: calcule o contrário.'),
  multi('est-m-012', 'Distribuições', 'E', 'Em uma distribuição normal, a média, a mediana e a moda:', [
    'estão em ordem crescente.',
    'estão em ordem decrescente.',
    'são sempre iguais a zero.',
    'dependem do desvio padrão para coincidir.',
    'são iguais.',
  ], 'A curva normal é simétrica e tem um único pico, no centro. A média só é zero na normal padrão.', 'Normal: simétrica, três medidas no centro.'),
  multi('est-m-013', 'Distribuições', 'C', 'Uma variável binomial tem n = 20 e p = 0,3. A média dessa variável é:', [
    '0,3',
    '4,2',
    '6,0',
    '10,0',
    '14,0',
  ], 'A média da binomial é n × p = 20 × 0,3. O valor 4,2 é a variância, n × p × (1 - p).', 'Binomial: média np, variância npq.'),
  multi('est-m-014', 'Amostragem', 'E', 'Uma cidade é dividida em faixas de renda, e em cada faixa sorteia-se uma parte dos moradores. Essa amostragem é:', [
    'por conveniência.',
    'por conglomerados.',
    'por cotas sem sorteio.',
    'sistemática.',
    'estratificada.',
  ], 'A população foi separada em grupos internamente parecidos, com sorteio em todos eles.', 'Estratos: sorteia em todos os grupos.'),
  multi('est-m-015', 'Amostragem', 'D', 'Mantido o nível de confiança, aumentar o tamanho da amostra faz a margem de erro:', [
    'ficar igual.',
    'dobrar.',
    'tornar-se nula.',
    'diminuir.',
    'aumentar.',
  ], 'O erro padrão da média cai com a raiz do tamanho da amostra, mas só chega a zero quando toda a população é observada.', 'Mais amostra, menos erro.'),
]
