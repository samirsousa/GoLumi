import { choicesOf } from './item.ts'

const multi = choicesOf('economia', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const economiaMulti = [
  multi('eco-m-001', 'Oferta e demanda', 'B', 'Se o preço da gasolina sobe e isso reduz a procura por carros a gasolina, os dois bens são:', [
    'inferiores.',
    'complementares.',
    'independentes.',
    'substitutos.',
    'de luxo.',
  ], 'Bens consumidos juntos são complementares: o aumento do preço de um reduz a demanda do outro.', 'Juntos no consumo: complementares.'),
  multi('eco-m-002', 'Oferta e demanda', 'E', 'Uma safra excepcional de café, com demanda constante, tende a provocar:', [
    'preço e quantidade inalterados.',
    'alta do preço e queda da quantidade vendida.',
    'alta do preço e aumento da quantidade vendida.',
    'queda do preço e queda da quantidade vendida.',
    'queda do preço e aumento da quantidade vendida.',
  ], 'A oferta desloca-se para a direita e encontra a demanda em preço menor e quantidade maior.', 'Mais oferta: preço cai, quantidade sobe.'),
  multi('eco-m-003', 'Oferta e demanda', 'C', 'O preço de um bem subiu 10%, e a quantidade demandada caiu 5%. A demanda por esse bem é:', [
    'de elasticidade unitária.',
    'perfeitamente elástica.',
    'inelástica.',
    'perfeitamente inelástica.',
    'elástica.',
  ], 'A elasticidade é 5 ÷ 10 = 0,5, menor que 1. Seria perfeitamente inelástica se a quantidade não mudasse.', 'Reagiu menos que o preço: inelástica.'),
  multi('eco-m-004', 'Estruturas de mercado', 'B', 'Muitos vendedores, produto idêntico e nenhum poder de fixar preço caracterizam:', [
    'a concorrência monopolística.',
    'a concorrência perfeita.',
    'o monopólio.',
    'o oligopólio.',
    'o monopsônio.',
  ], 'Na concorrência perfeita, cada empresa aceita o preço de mercado. Na monopolística, o produto é diferenciado.', 'Ninguém manda no preço: concorrência perfeita.'),
  multi('eco-m-005', 'Estruturas de mercado', 'A', 'Uma única empresa compra toda a produção de leite de uma região. Esse mercado é um:', [
    'monopsônio.',
    'mercado contestável.',
    'monopólio.',
    'cartel.',
    'oligopólio.',
  ], 'No monopsônio há um único comprador. No monopólio, um único vendedor.', 'Um só compra: monopsônio.'),
  multi('eco-m-006', 'Falhas de mercado', 'D', 'A poluição de uma fábrica que prejudica os moradores vizinhos, sem compensação, é exemplo de:', [
    'economia de escala.',
    'externalidade positiva.',
    'bem público.',
    'externalidade negativa.',
    'seleção adversa.',
  ], 'O custo recai sobre terceiros que não participam da transação.', 'Prejuízo a terceiro: externalidade negativa.'),
  multi('eco-m-007', 'Falhas de mercado', 'E', 'Os bens públicos, em sentido econômico, são:', [
    'rivais e excludentes.',
    'todos os produzidos pelo governo.',
    'rivais e não excludentes.',
    'não rivais e excludentes.',
    'não rivais e não excludentes.',
  ], 'O uso por um não reduz o de outro, e não se pode impedir o acesso. Ser produzido pelo governo não basta.', 'Todos usam, e ninguém fica de fora.'),
  multi('eco-m-008', 'Falhas de mercado', 'B', 'Depois de contratar o seguro, o motorista passa a dirigir com menos cuidado. Trata-se de:', [
    'seleção adversa.',
    'risco moral.',
    'externalidade positiva.',
    'efeito manada.',
    'bem comum.',
  ], 'O risco moral surge depois do contrato. A seleção adversa ocorre antes, na escolha.', 'Mudou depois do contrato: risco moral.'),
  multi('eco-m-009', 'Macroeconomia', 'D', 'O Produto Interno Bruto mede o valor:', [
    'da renda dos nacionais, inclusive a obtida no exterior.',
    'das exportações menos as importações do período.',
    'do patrimônio acumulado pelas famílias do país.',
    'dos bens e serviços finais produzidos no país em um período.',
    'de todos os bens vendidos, somados os intermediários.',
  ], 'Só entram bens finais, para evitar dupla contagem, e o critério é o território.', 'PIB: final e dentro do país.'),
  multi('eco-m-010', 'Macroeconomia', 'A', 'O aumento da taxa básica de juros pelo Banco Central tende a:', [
    'desestimular o consumo e conter a inflação.',
    'estimular o crédito e elevar a inflação.',
    'ampliar a base monetária da economia.',
    'eliminar a dívida pública em títulos.',
    'elevar os gastos de investimento das empresas.',
  ], 'Juros maiores encarecem o crédito e reduzem a demanda. É política monetária contracionista.', 'Juro sobe, consumo esfria.'),
  multi('eco-m-011', 'Macroeconomia', 'D', 'A elevação do recolhimento compulsório dos bancos tem como efeito:', [
    'reduzir os impostos pagos pelos correntistas.',
    'valorizar os imóveis usados em garantia.',
    'aumentar o papel-moeda emitido pelo Tesouro.',
    'reduzir a capacidade de criação de moeda pelos bancos.',
    'aumentar o volume de empréstimos bancários.',
  ], 'Com mais dinheiro retido no Banco Central, sobra menos para emprestar.', 'Compulsório alto, crédito baixo.'),
  multi('eco-m-012', 'Finanças públicas', 'A', 'O resultado primário do governo é obtido por:', [
    'receitas menos despesas, sem considerar os juros da dívida.',
    'receitas menos despesas, com os juros da dívida.',
    'receitas de impostos menos as transferências.',
    'total da dívida menos os ativos do governo.',
    'despesas de capital menos as despesas correntes.',
  ], 'Com os juros, obtém-se o resultado nominal.', 'Primário não vê juros.'),
  multi('eco-m-013', 'Finanças públicas', 'C', 'Segundo Musgrave, corrigir desigualdades de renda por meio de tributos e transferências é função:', [
    'estabilizadora.',
    'alocativa.',
    'distributiva.',
    'regulatória.',
    'normativa.',
  ], 'A alocativa trata do fornecimento de bens públicos, e a estabilizadora, de emprego, preços e crescimento.', 'Alocar, distribuir, estabilizar.'),
  multi('eco-m-014', 'Finanças públicas', 'C', 'Um tributo é regressivo quando:', [
    'cobra o mesmo percentual da renda de todos.',
    'incide somente sobre o patrimônio.',
    'pesa proporcionalmente mais sobre quem ganha menos.',
    'tem alíquota maior para quem ganha mais.',
    'é devolvido ao contribuinte no ano seguinte.',
  ], 'É o caso típico dos tributos sobre consumo, que tomam parcela maior da renda dos mais pobres.', 'Regressivo pesa no menor.'),
  multi('eco-m-015', 'Economia comportamental', 'E', 'Deixar inscrito automaticamente o servidor em um plano, com direito de sair quando quiser, é exemplo de:', [
    'tributo, que pune quem não adere.',
    'proibição, que elimina as demais escolhas.',
    'subsídio, que reduz o preço da adesão.',
    'aversão à perda, que impede qualquer escolha.',
    'nudge, que usa a opção padrão para orientar a escolha.',
  ], 'O nudge muda o ambiente da decisão sem proibir opções nem alterar de forma relevante os incentivos.', 'Nudge: empurrão com liberdade.'),
]
