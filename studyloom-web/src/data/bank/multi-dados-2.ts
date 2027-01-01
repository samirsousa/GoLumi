import { choicesOf } from './item.ts'

const multi = choicesOf('dados', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const dados2Multi = [
  multi('dad2-m-001', 'Tipos de variáveis', 'A', 'A renda mensal de um contribuinte, medida em reais, é variável:', [
    'quantitativa contínua.',
    'binária.',
    'categórica simples.',
    'qualitativa ordinal.',
    'qualitativa nominal.',
  ], 'Ela resulta de medida e pode assumir valores fracionados em um intervalo.', 'Mede: contínua.'),
  multi('dad2-m-002', 'Bancos de dados', 'B', 'A coluna de uma tabela que aponta para a chave primária de outra é a chave:', [
    'candidata.',
    'estrangeira.',
    'secreta.',
    'composta.',
    'alternativa.',
  ], 'Ela garante a ligação coerente entre as tabelas.', 'Aponta para fora: estrangeira.'),
  multi('dad2-m-003', 'Bancos de dados', 'D', 'Para juntar, em SQL, os dados de duas tabelas por uma coluna em comum, usa-se:', [
    'INSERT.',
    'DELETE.',
    'UPDATE.',
    'JOIN.',
    'DROP.',
  ], 'O INNER JOIN devolve as linhas com correspondência nas duas tabelas.', 'Juntar: JOIN.'),
  multi('dad2-m-004', 'Análise', 'E', 'Separar contribuintes em grupos parecidos, sem categorias definidas antes, é tarefa de:', [
    'criptografia.',
    'regressão.',
    'normalização.',
    'classificação.',
    'agrupamento.',
  ], 'O agrupamento é aprendizado não supervisionado. A classificação parte de categorias conhecidas.', 'Sem rótulo: agrupar.'),
  multi('dad2-m-005', 'Análise', 'C', 'Prever o valor da arrecadação do próximo mês, com base no histórico, é tarefa de:', [
    'agrupamento.',
    'deduplicação.',
    'regressão.',
    'anonimização.',
    'classificação.',
  ], 'A regressão estima um número. A classificação escolhe uma categoria.', 'Prever número: regressão.'),
  multi('dad2-m-006', 'Inteligência artificial', 'A', 'Um modelo classifica mal certo grupo, porque ele quase não aparece nos dados de treino. O problema é de:', [
    'viés dos dados.',
    'criptografia fraca.',
    'excesso de memória.',
    'falta de energia.',
    'chave duplicada.',
  ], 'A amostra de treino não representa bem a população.', 'Treino torto, resposta torta.'),
]
