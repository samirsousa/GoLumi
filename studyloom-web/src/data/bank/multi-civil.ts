import { choicesOf } from './item.ts'

const multi = choicesOf('civil', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const civilMulti = [
  multi('civ-m-001', 'LINDB', 'C', 'Salvo disposição contrária, a lei começa a vigorar no país, depois de publicada, em:', [
    '15 dias.',
    '30 dias.',
    '45 dias.',
    '90 dias.',
    '120 dias.',
  ], 'É o prazo padrão da vacatio legis. A própria lei pode fixar outro.', 'Lei calada: 45 dias.', 'LINDB (Decreto-Lei nº 4.657/1942), art. 1º'),
  multi('civ-m-002', 'LINDB', 'C', 'Quando a lei for omissa, o juiz decidirá de acordo com:', [
    'a sua convicção política.',
    'a lei do país de origem do réu.',
    'a analogia, os costumes e os princípios gerais.',
    'o costume, ainda que contrário à lei.',
    'a vontade da parte mais fraca.',
  ], 'A omissão da lei não autoriza o juiz a deixar de decidir.', 'Faltou lei: analogia, costume, princípio.', 'LINDB (Decreto-Lei nº 4.657/1942), art. 4º'),
  multi('civ-m-003', 'Pessoas e bens', 'E', 'São absolutamente incapazes de exercer pessoalmente os atos da vida civil:', [
    'os ébrios habituais.',
    'os menores de 18 anos.',
    'os pródigos.',
    'as pessoas com deficiência.',
    'os menores de 16 anos.',
  ], 'Pródigos, ébrios habituais e maiores de 16 e menores de 18 anos são relativamente incapazes. A deficiência, por si, não retira a capacidade.', 'Absoluta: só menor de 16.', 'Código Civil, art. 3º'),
  multi('civ-m-004', 'Pessoas e bens', 'B', 'A desconsideração da personalidade jurídica, no Código Civil, exige:', [
    'condenação criminal do administrador.',
    'desvio de finalidade ou confusão patrimonial.',
    'encerramento regular da empresa.',
    'simples falta de pagamento de uma dívida.',
    'pedido de todos os sócios.',
  ], 'São as duas formas de abuso da personalidade previstas na lei.', 'Abuso: desvio ou confusão.', 'Código Civil, art. 50'),
  multi('civ-m-005', 'Pessoas e bens', 'B', 'Os bens públicos, quanto à usucapião:', [
    'podem ser usucapidos após 10 anos.',
    'não estão sujeitos a ela.',
    'só são protegidos se forem ruas e praças.',
    'podem ser usucapidos se dominicais.',
    'podem ser usucapidos se rurais.',
  ], 'A regra alcança todos os bens públicos, inclusive os dominicais.', 'Bem público não se usucapa.', 'Código Civil, art. 102'),
  multi('civ-m-006', 'Negócio jurídico', 'A', 'O negócio jurídico celebrado por pessoa absolutamente incapaz é:', [
    'nulo.',
    'anulável.',
    'ineficaz por um ano.',
    'válido.',
    'válido, se escrito.',
  ], 'A incapacidade relativa é que torna o negócio anulável.', 'Absoluta anula de vez. Relativa é anulável.', 'Código Civil, art. 166, I'),
  multi('civ-m-007', 'Negócio jurídico', 'C', 'Premido pela necessidade de salvar o filho de grave dano, conhecido pela outra parte, o pai assume dívida excessiva. O defeito é:', [
    'dolo.',
    'coação física.',
    'estado de perigo.',
    'erro.',
    'lesão.',
  ], 'Na lesão, há premente necessidade ou inexperiência, sem exigir o risco de grave dano à pessoa.', 'Salvar alguém: estado de perigo.', 'Código Civil, art. 156'),
  multi('civ-m-008', 'Negócio jurídico', 'C', 'Quando a lei não fixa prazo menor, a prescrição ocorre em:', [
    '3 anos.',
    '5 anos.',
    '10 anos.',
    '15 anos.',
    '20 anos.',
  ], 'A reparação civil, por exemplo, tem prazo próprio de três anos.', 'Regra geral: dez.', 'Código Civil, art. 205'),
  multi('civ-m-009', 'Responsabilidade civil', 'E', 'O titular que exerce seu direito excedendo manifestamente os limites da boa-fé:', [
    'fica isento de reparar o dano.',
    'só responde se houver crime.',
    'pratica ato apenas imoral.',
    'age em exercício regular de direito.',
    'comete ato ilícito.',
  ], 'É o abuso de direito, equiparado pela lei ao ato ilícito.', 'Abusar do direito é ilícito.', 'Código Civil, art. 187'),
  multi('civ-m-010', 'Direito empresarial', 'B', 'Empresário é quem exerce profissionalmente atividade:', [
    'eventual de venda de bens usados.',
    'econômica organizada para produzir ou circular bens ou serviços.',
    'pública, por concurso.',
    'intelectual de natureza científica, sem empregados.',
    'sem fins lucrativos, em associação.',
  ], 'A profissão intelectual, científica, literária ou artística não é empresa, salvo se for elemento de empresa.', 'Empresa: profissional e organizada.', 'Código Civil, art. 966'),
  multi('civ-m-011', 'Bem de família', 'E', 'O imóvel residencial próprio da família, em regra, é:', [
    'bem público dominical.',
    'penhorável por qualquer dívida.',
    'penhorável apenas à noite.',
    'penhorável pela metade.',
    'impenhorável.',
  ], 'Há exceções, como o crédito do financiamento do próprio imóvel.', 'Casa da família: protegida, com exceções.', 'Lei nº 8.009/1990, art. 1º'),
  multi('civ-m-012', 'Direito do Consumidor', 'B', 'O consumidor que compra pela Internet pode desistir do contrato no prazo de:', [
    '2 dias.',
    '7 dias.',
    '15 dias.',
    '30 dias.',
    '90 dias.',
  ], 'O prazo conta da assinatura ou do recebimento do produto e vale para contratação fora do estabelecimento.', 'Comprou de longe: 7 dias.', 'Lei nº 8.078/1990, art. 49'),
  multi('civ-m-013', 'Direito do Consumidor', 'C', 'O direito de reclamar de vício aparente em produto durável caduca em:', [
    '7 dias.',
    '30 dias.',
    '90 dias.',
    '180 dias.',
    '360 dias.',
  ], 'O prazo de 30 dias é o dos produtos e serviços não duráveis.', 'Durável 90, não durável 30.', 'Lei nº 8.078/1990, art. 26, II'),
  multi('civ-m-014', 'Direito do Consumidor', 'D', 'Exigir que o cliente leve um seguro para poder comprar o eletrodoméstico é:', [
    'exercício regular da oferta.',
    'cláusula de arrependimento.',
    'vício do produto.',
    'venda casada, prática abusiva.',
    'publicidade enganosa por omissão.',
  ], 'É vedado condicionar o fornecimento de um produto ao de outro.', 'Só vende junto: venda casada.', 'Lei nº 8.078/1990, art. 39, I'),
  multi('civ-m-015', 'Direito do Consumidor', 'A', 'O consumidor que pagou quantia cobrada indevidamente tem direito, em regra, a receber:', [
    'o dobro do que pagou em excesso.',
    'crédito para novas compras.',
    'o triplo do valor total.',
    'metade do valor pago.',
    'apenas o valor pago em excesso.',
  ], 'O valor é acrescido de correção e juros. A lei ressalva o engano justificável.', 'Cobrou e recebeu errado: devolve em dobro.', 'Lei nº 8.078/1990, art. 42, parágrafo único'),
]
