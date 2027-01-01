import { itemsOf } from './item.ts'

const item = itemsOf('economia')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const economia = [
  item('eco-ce-001', 'Microeconomia', 'C', 'o aumento da renda dos consumidores eleva a demanda por um bem normal.', 'No bem inferior ocorre o contrário: a demanda cai quando a renda sobe.', 'Renda sobe, bem normal sobe.'),
  item('eco-ce-002', 'Microeconomia', 'E', 'a queda do preço de um bem desloca a sua curva de demanda para a direita.', 'A mudança do próprio preço move o ponto ao longo da curva. O deslocamento vem de outros fatores.', 'Preço anda na curva, renda desloca.'),
  item('eco-ce-003', 'Microeconomia', 'C', 'um tabelamento de preço abaixo do equilíbrio tende a provocar escassez.', 'Com preço baixo, a quantidade demandada supera a ofertada.', 'Teto baixo, prateleira vazia.'),
  item('eco-ce-004', 'Microeconomia', 'E', 'se a demanda é inelástica, o aumento do preço reduz a receita total do vendedor.', 'A quantidade cai proporcionalmente menos que o preço, e a receita aumenta.', 'Inelástica: preço sobe, receita sobe.'),
  item('eco-ce-005', 'Microeconomia', 'C', 'quanto mais inelástica a demanda em relação à oferta, maior a parcela do imposto suportada pelo consumidor.', 'Quem tem menos condição de reagir ao preço arca com a maior parte do tributo.', 'O imposto fica com quem não foge.'),
  item('eco-ce-006', 'Microeconomia', 'E', 'no monopólio, o preço é menor e a quantidade é maior que na concorrência perfeita.', 'O monopolista restringe a quantidade e cobra preço maior, o que gera perda de eficiência.', 'Monopólio: menos produto, mais preço.'),
  item('eco-ce-007', 'Microeconomia', 'C', 'o custo de oportunidade é o valor da melhor alternativa de que se abre mão.', 'Escolher uma opção implica desistir da segunda melhor.', 'O preço do que ficou para trás.'),
  item('eco-ce-008', 'Falhas de mercado', 'C', 'a iluminação pública é exemplo de bem não rival e não excludente.', 'O uso por uma pessoa não diminui o das outras, e não é viável impedir o acesso.', 'Luz da rua: de todos.'),
  item('eco-ce-009', 'Falhas de mercado', 'E', 'a vacinação gera externalidade negativa, porque beneficia quem não se vacinou.', 'O benefício a terceiros é externalidade positiva.', 'Bom para o vizinho: positiva.'),
  item('eco-ce-010', 'Falhas de mercado', 'C', 'a informação desigual entre as partes antes do contrato pode gerar seleção adversa.', 'O plano de saúde que atrai sobretudo pessoas de maior risco é um exemplo.', 'Antes do contrato: seleção adversa.'),
  item('eco-ce-011', 'Macroeconomia', 'E', 'a compra de um apartamento usado entra no cálculo do Produto Interno Bruto do ano pelo valor do imóvel.', 'O imóvel já foi contado quando produzido. Só a comissão do corretor é produção nova.', 'Usado não é produção.'),
  item('eco-ce-012', 'Macroeconomia', 'C', 'a compra de títulos públicos pelo Banco Central aumenta a quantidade de moeda em circulação.', 'O Banco Central paga pelos títulos e injeta dinheiro na economia.', 'Compra título, solta dinheiro.'),
  item('eco-ce-013', 'Macroeconomia', 'E', 'a desvalorização do real encarece as exportações brasileiras para o comprador estrangeiro.', 'Com o real mais fraco, o produto brasileiro fica mais barato em moeda estrangeira.', 'Real fraco ajuda a exportar.'),
  item('eco-ce-014', 'Macroeconomia', 'C', 'o PIB nominal pode crescer sem aumento da produção, apenas pela alta dos preços.', 'O PIB real desconta a variação de preços.', 'Nominal leva inflação junto.'),
  item('eco-ce-015', 'Finanças públicas', 'C', 'o déficit nominal inclui os juros da dívida pública.', 'O resultado primário exclui os juros.', 'Nominal tem juros.'),
  item('eco-ce-016', 'Finanças públicas', 'E', 'redistribuir renda por meio de tributos é a função alocativa do Estado.', 'É a função distributiva. A alocativa trata da oferta de bens públicos.', 'Mexeu na renda: distributiva.'),
  item('eco-ce-017', 'Finanças públicas', 'C', 'o imposto com alíquotas crescentes conforme a renda é progressivo.', 'Quem ganha mais paga proporção maior da renda.', 'Progressivo sobe com a renda.'),
  item('eco-ce-018', 'Finanças públicas', 'E', 'um imposto economicamente neutro é o que mais altera as decisões dos agentes.', 'A neutralidade busca interferir o mínimo possível nas decisões econômicas.', 'Neutro não mexe na escolha.'),
  item('eco-ce-019', 'Finanças públicas', 'C', 'elevar gastos públicos e reduzir tributos são medidas de política fiscal expansionista.', 'As duas aumentam a demanda agregada.', 'Gastar mais e tributar menos: expansão.'),
  item('eco-ce-020', 'Finanças públicas', 'E', 'as necessidades de financiamento do setor público diminuem quando aumenta o déficit.', 'Quanto maior o déficit, maior a necessidade de financiamento.', 'Déficit pede dinheiro.'),
  item('eco-ce-021', 'Mercados e elasticidade', 'C', 'se dois bens são substitutos, a alta do preço de um tende a aumentar a demanda do outro.', 'O consumidor troca o que ficou caro pelo que atende à mesma necessidade.', 'Trocou um pelo outro.'),
  item('eco-ce-022', 'Mercados e elasticidade', 'E', 'o preço mínimo fixado acima do equilíbrio tende a causar falta do produto.', 'Ele tende a causar excesso de oferta. A falta vem do preço máximo abaixo do equilíbrio.', 'Piso alto: sobra.'),
  item('eco-ce-023', 'Mercados e elasticidade', 'C', 'a demanda por um remédio essencial, sem substituto, tende a ser inelástica ao preço.', 'O consumidor compra quase a mesma quantidade mesmo com preço maior.', 'Sem opção: inelástica.'),
  item('eco-ce-024', 'Mercados e elasticidade', 'E', 'na concorrência perfeita, cada empresa escolhe o preço do seu produto.', 'Ela aceita o preço de mercado. Quem tem poder sobre o preço é o monopolista.', 'Perfeita: aceita o preço.'),
  item('eco-ce-025', 'Mercados e elasticidade', 'C', 'no longo prazo, todos os custos da empresa são variáveis.', 'No curto prazo, pelo menos um fator, como o prédio, é fixo.', 'Longo prazo: tudo muda.'),
  item('eco-ce-026', 'Governo e moeda', 'E', 'a redução da taxa básica de juros tende a desestimular o crédito.', 'Ela barateia o crédito e estimula o consumo e o investimento.', 'Juro cai, crédito sobe.'),
  item('eco-ce-027', 'Governo e moeda', 'C', 'a taxa de desemprego considera apenas quem procura trabalho e está disponível.', 'Quem não trabalha nem procura emprego fica fora da força de trabalho.', 'Desempregado procura.'),
  item('eco-ce-028', 'Governo e moeda', 'C', 'o imposto de alíquota única sobre o consumo básico tende a ser regressivo.', 'As famílias pobres gastam parcela maior da renda em consumo.', 'Consumo pesa no pobre.'),
  item('eco-ce-029', 'Governo e moeda', 'E', 'a dívida pública diminui sempre que o governo tem superávit primário.', 'Se os juros superarem o superávit, a dívida ainda cresce.', 'Primário não inclui juros.'),
  item('eco-ce-030', 'Governo e moeda', 'C', 'deflação é a queda generalizada e persistente dos preços.', 'A desinflação é apenas a alta mais lenta dos preços.', 'Cai: deflação. Sobe menos: desinflação.'),
]
