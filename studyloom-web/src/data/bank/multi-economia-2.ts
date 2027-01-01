import { choicesOf } from './item.ts'

const multi = choicesOf('economia', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const economia2Multi = [
  multi('eco2-m-001', 'Microeconomia', 'B', 'O preço do café sobe e aumenta a procura por chá. Café e chá são bens:', [
    'inferiores.',
    'substitutos.',
    'públicos.',
    'complementares.',
    'independentes.',
  ], 'Um atende à mesma necessidade do outro. Nos complementares, a alta de um reduz a procura pelo outro.', 'Um no lugar do outro.'),
  multi('eco2-m-002', 'Microeconomia', 'C', 'A renda das famílias sobe, e elas compram menos de um produto. Esse bem é:', [
    'normal.',
    'complementar.',
    'inferior.',
    'de luxo.',
    'público.',
  ], 'No bem normal, a procura cresce com a renda. No inferior, diminui.', 'Renda sobe, procura cai: inferior.'),
  multi('eco2-m-003', 'Microeconomia', 'A', 'Um aumento de imposto sobre a produção tende a deslocar a curva de:', [
    'oferta para a esquerda.',
    'demanda para a esquerda.',
    'demanda para a direita.',
    'oferta para a direita.',
    'renda para a direita.',
  ], 'O imposto eleva o custo, e as empresas oferecem menos a cada preço.', 'Custo sobe, oferta recua.'),
  multi('eco2-m-004', 'Microeconomia', 'B', 'O governo fixa preço máximo abaixo do equilíbrio. O resultado provável é:', [
    'excesso de oferta.',
    'escassez.',
    'queda da procura.',
    'equilíbrio imediato.',
    'aumento da produção.',
  ], 'Ao preço menor, mais gente quer comprar e menos empresas querem vender.', 'Teto baixo: falta produto.'),
  multi('eco2-m-005', 'Microeconomia', 'E', 'Três empresas dominam um mercado e acompanham as decisões umas das outras. Trata-se de:', [
    'monopólio.',
    'concorrência monopolística.',
    'concorrência perfeita.',
    'monopsônio.',
    'oligopólio.',
  ], 'O traço central é a interdependência entre poucas empresas.', 'Poucos vendedores: oligopólio.'),
  multi('eco2-m-006', 'Microeconomia', 'C', 'O custo que não muda com a quantidade produzida, no curto prazo, é o custo:', [
    'médio total.',
    'variável.',
    'fixo.',
    'marginal.',
    'de oportunidade.',
  ], 'O aluguel da fábrica é um exemplo. O custo variável acompanha a produção.', 'Produziu ou não, paga.'),
  multi('eco2-m-007', 'Microeconomia', 'D', 'O custo de produzir uma unidade a mais é o custo:', [
    'contábil.',
    'fixo.',
    'afundado.',
    'marginal.',
    'histórico.',
  ], 'A decisão de produzir mais compara o custo marginal com a receita adicional.', 'Mais uma: marginal.'),
  multi('eco2-m-008', 'Microeconomia', 'E', 'O vendedor de um carro usado sabe de defeitos que o comprador desconhece. A situação é de:', [
    'bem público.',
    'externalidade positiva.',
    'concorrência perfeita.',
    'economia de escala.',
    'informação assimétrica.',
  ], 'Antes do contrato, ela pode levar à seleção adversa, em que os bons produtos saem do mercado.', 'Um sabe mais que o outro.'),
  multi('eco2-m-009', 'Macroeconomia', 'E', 'Na ótica da despesa, compõem o PIB o consumo, o investimento, os gastos do governo e:', [
    'as importações somadas.',
    'os salários.',
    'as transferências de renda.',
    'os lucros retidos.',
    'as exportações líquidas.',
  ], 'Exportações líquidas são as exportações menos as importações.', 'C + I + G + (X − M).'),
  multi('eco2-m-010', 'Macroeconomia', 'D', 'O PIB cresceu 5%, e a população cresceu 1%. O PIB por habitante:', [
    'ficou igual.',
    'diminuiu.',
    'triplicou.',
    'aumentou.',
    'não pode ser comparado.',
  ], 'O produto cresceu mais que a população, e por isso há mais produto por pessoa.', 'Produto ganhou da população.'),
  multi('eco2-m-011', 'Macroeconomia', 'A', 'A inflação causada pelo aumento do preço da energia e das matérias-primas é de:', [
    'custos.',
    'excesso de consumo.',
    'inércia monetária.',
    'câmbio fixo.',
    'demanda.',
  ], 'Na inflação de demanda, a origem é a procura maior que a oferta.', 'Produzir ficou caro: custos.'),
  multi('eco2-m-012', 'Macroeconomia', 'B', 'Quando o Banco Central vende títulos públicos ao mercado, a quantidade de moeda:', [
    'torna-se infinita.',
    'diminui.',
    'aumenta.',
    'dobra.',
    'não se altera.',
  ], 'Os compradores entregam dinheiro em troca dos títulos, e ele sai de circulação.', 'Vende título, recolhe dinheiro.'),
  multi('eco2-m-013', 'Macroeconomia', 'C', 'A valorização do real frente ao dólar tende a:', [
    'elevar o preço do dólar.',
    'reduzir viagens ao exterior.',
    'baratear as importações.',
    'encarecer as importações.',
    'estimular as exportações.',
  ], 'Com menos reais, compra-se o mesmo dólar. As exportações perdem competitividade.', 'Real forte: importado barato.'),
  multi('eco2-m-014', 'Setor público', 'A', 'Fornecer segurança e defesa nacional, que o mercado não oferece bem, é função:', [
    'alocativa.',
    'estabilizadora.',
    'monetária.',
    'cambial.',
    'distributiva.',
  ], 'Na função alocativa, o governo oferece bens públicos e corrige falhas de mercado.', 'Oferecer bem público: alocar.'),
  multi('eco2-m-015', 'Setor público', 'D', 'Usar gasto público e tributos para conter a inflação e o desemprego é função:', [
    'regulatória.',
    'notarial.',
    'distributiva.',
    'estabilizadora.',
    'alocativa.',
  ], 'O foco é o nível geral de preços, de emprego e de atividade.', 'Suavizar a economia: estabilizar.'),
]
