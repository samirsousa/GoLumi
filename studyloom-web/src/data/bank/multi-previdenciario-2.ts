import { choicesOf } from './item.ts'

const multi = choicesOf('previdenciario', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const previdenciario2Multi = [
  multi('prv2-m-001', 'Benefícios', 'C', 'O filho sem deficiência ou invalidez perde a cota da pensão por morte ao completar:', [
    '16 anos',
    '18 anos',
    '21 anos',
    '24 anos',
    '25 anos',
  ], 'O fato de cursar faculdade não prorroga a cota até os 24 anos.', 'Pensão do filho: 21.', 'Decreto nº 3.048/1999, art. 114, II'),
  multi('prv2-m-002', 'Benefícios', 'C', 'O auxílio por incapacidade temporária exige que o segurado fique incapacitado por mais de:', [
    '5 dias',
    '10 dias',
    '15 dias',
    '30 dias',
    '60 dias',
  ], 'Até esse limite, o salário do empregado é pago pela empresa.', 'Mais de quinze.', 'Decreto nº 3.048/1999, art. 71'),
  multi('prv2-m-003', 'Benefícios', 'C', 'Uma segurada aposentada volta a trabalhar e tem um filho. O salário-maternidade:', [
    'é vedado.',
    'é pago ao pai.',
    'é devido.',
    'depende de nova aposentadoria.',
    'é pago pela metade.',
  ], 'É uma das prestações a que o aposentado que volta ao trabalho tem direito.', 'Aposentada também recebe.', 'Decreto nº 3.048/1999, art. 103'),
  multi('prv2-m-004', 'Acumulação e prazos', 'D', 'Não é permitido receber ao mesmo tempo:', [
    'salário e aposentadoria por idade.',
    'salário e pensão por morte.',
    'aluguel e aposentadoria.',
    'duas aposentadorias do RGPS.',
    'pensão por morte e salário-maternidade.',
  ], 'Também é vedado acumular auxílio-acidente com aposentadoria, salvo direito adquirido.', 'Uma aposentadoria por regime.', 'Decreto nº 3.048/1999, art. 167, II'),
  multi('prv2-m-005', 'Acumulação e prazos', 'D', 'O prazo de decadência para pedir a revisão do ato de concessão de benefício é de:', [
    '2 anos',
    '3 anos',
    '5 anos',
    '10 anos',
    '20 anos',
  ], 'O prazo de 5 anos é o da prescrição das parcelas vencidas.', 'Revisar: dez. Parcelas: cinco.', 'Decreto nº 3.048/1999, art. 347'),
  multi('prv2-m-006', 'Qualidade de segurado', 'E', 'Quem está recebendo auxílio por incapacidade temporária mantém a qualidade de segurado:', [
    'por 24 meses.',
    'por 3 meses.',
    'por 6 meses.',
    'por 12 meses.',
    'sem limite de prazo.',
  ], 'A regra vale durante o recebimento do benefício. Ela não alcança o auxílio-acidente.', 'Recebendo: segurado.', 'Decreto nº 3.048/1999, art. 13, I'),
]
