// Gera docs/revisao-questoes.csv para conferir no Excel ou no Google Planilhas.
// Uso, em studyloom-web: node --experimental-strip-types scripts/exportar-revisao.mjs
import { existsSync, writeFileSync } from 'node:fs'
import { base } from '../src/data/bank/base.ts'
import { banks } from '../src/data/bank/index.ts'
import { topicById } from '../src/data/questions.ts'

const questions = [base, ...(await Promise.all(banks.map((b) => b.load())))].flat()

const target = new URL('../../docs/revisao-questoes.csv', import.meta.url)
// Não apaga anotações da conferência por engano
if (existsSync(target) && !process.argv.includes('--sobrescrever')) {
  console.error('docs/revisao-questoes.csv já existe. Use --sobrescrever se ele não tiver anotações.')
  process.exit(1)
}

const header = [
  'Id', 'Matéria', 'Assunto', 'Enunciado', 'A', 'B', 'C', 'D', 'E', 'Gabarito', 'Comentário', 'Macete',
  'Base legal', 'Parecer (aprovada, ajustar ou reprovada)', 'Observações do revisor',
]
const rows = questions.map((q) => {
  const text = (key) => (q.type === 'multiple_choice' ? q.options.find((o) => o.key === key)?.text : '')
  const answer = q.type === 'multiple_choice' ? q.answer : q.answer === 'C' ? 'CERTO' : 'ERRADO'
  return [
    q.id, topicById(q.topicId).subject, q.assunto, q.question, ...'ABCDE'.split('').map(text), answer,
    q.explanation, q.tip, q.source ?? '', '', '',
  ]
})
const cell = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
// BOM e ponto e vírgula: o Excel em português abre com acentos e colunas certos
writeFileSync(target, '\uFEFF' + [header, ...rows].map((r) => r.map(cell).join(';')).join('\r\n'))
console.log(`${rows.length} questões exportadas para docs/revisao-questoes.csv`)
