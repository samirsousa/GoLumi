import type { Question, QuestionType, TopicId } from './questions.ts'

// Questões de cálculo criadas pelo app. Cada modelo sorteia os números e calcula o gabarito.
// Os valores errados saem de enganos comuns, como usar a fórmula de outro caso.

interface Rng {
  // Inteiro de a até b, inclusive
  int: (a: number, b: number) => number
  one: <T>(list: T[]) => T
}

interface Draft {
  setup: string
  ask: string
  // Frase completa com o valor, para o item de Certo ou Errado
  claim: (value: string) => string
  answer: number
  wrong: number[]
  fmt: (n: number) => string
  // Distância entre os valores extras, quando os enganos comuns coincidem
  step: number
  explanation: string
}

export interface Model {
  id: string
  topicId: TopicId
  assunto: string
  tip: string
  make: (r: Rng) => Draft
}

// Formatadores prontos, porque criar um a cada número é lento
const formats = [0, 1, 2, 3, 4].map((max) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: max }))
const money = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const dec = (n: number, max = 2) => formats[max].format(n)
const brl = (n: number) => `R$ ${money.format(n)}`
const unit = (name: string) => (n: number) => `${dec(n)} ${name}`
const pct = (n: number) => `${dec(n)}%`
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
const choose = (n: number, k: number) => {
  let out = 1
  for (let i = 1; i <= k; i++) out = (out * (n - k + i)) / i
  return Math.round(out)
}
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))

const models: Model[] = [
  // Raciocínio Lógico
  {
    id: 'pa', topicId: 'raciocinio', assunto: 'Progressão aritmética', tip: 'Termo n: a1 + (n - 1) vezes a razão.',
    make: (r) => {
      const a = r.int(3, 20), q = r.int(3, 9), n = r.int(15, 40)
      return {
        setup: `Em uma repartição, foram protocolados ${a} processos no primeiro dia e, a cada dia seguinte, ${q} processos a mais que no dia anterior.`,
        ask: `O número de processos protocolados no ${n}º dia foi:`,
        claim: (v) => `no ${n}º dia, foram protocolados ${v} processos.`,
        answer: a + (n - 1) * q, wrong: [a + n * q, a + (n - 2) * q, n * q, (n - 1) * q], fmt: dec, step: q,
        explanation: `É uma progressão aritmética: ${a} + (${n} - 1) x ${q} = ${a + (n - 1) * q}. O primeiro dia já está contado, por isso são ${n - 1} aumentos.`,
      }
    },
  },
  {
    id: 'somapa', topicId: 'raciocinio', assunto: 'Progressão aritmética', tip: 'Soma: média entre o primeiro e o último, vezes a quantidade.',
    make: (r) => {
      const a = r.int(5, 15), q = r.int(1, 4) * 2, n = r.int(4, 10) * 2, last = a + (n - 1) * q
      const s = ((a + last) * n) / 2
      return {
        setup: `Um candidato resolveu ${a} questões no primeiro dia de estudo e aumentou ${q} questões a cada dia.`,
        ask: `Ao fim de ${n} dias, o total de questões resolvidas foi:`,
        claim: (v) => `ao fim de ${n} dias, o candidato resolveu ${v} questões ao todo.`,
        answer: s, wrong: [(a + last) * n, s + (q * n) / 2, last * n, a * n], fmt: dec, step: n,
        explanation: `No último dia foram ${last} questões. A soma é (${a} + ${last}) x ${n} / 2 = ${dec(s)}.`,
      }
    },
  },
  {
    id: 'comb', topicId: 'raciocinio', assunto: 'Análise combinatória', tip: 'Se a ordem não muda o grupo, é combinação.',
    make: (r) => {
      const n = r.int(6, 15), k = r.int(2, 4), c = choose(n, k)
      const arr = c * [2, 6, 24][k - 2]
      return {
        setup: `Uma unidade tem ${n} servidores e precisa formar uma comissão de ${k} membros, todos com a mesma função.`,
        ask: 'O número de comissões diferentes que podem ser formadas é:',
        claim: (v) => `é possível formar ${v} comissões diferentes.`,
        answer: c, wrong: [arr, choose(n, k - 1), n * k, n ** k], fmt: dec, step: n,
        explanation: `A ordem não importa, porque os membros têm a mesma função: combinação de ${n} elementos, ${k} a ${k} = ${dec(c)}. Contar a ordem daria ${dec(arr)}.`,
      }
    },
  },
  {
    id: 'arranjo', topicId: 'raciocinio', assunto: 'Análise combinatória', tip: 'Cargos diferentes: a ordem importa, multiplique as opções.',
    make: (r) => {
      const n = r.int(5, 20), a = n * (n - 1) * (n - 2)
      return {
        setup: `Um conselho com ${n} membros vai escolher, entre eles, um presidente, um vice e um secretário. Ninguém acumula funções.`,
        ask: 'O número de escolhas possíveis é:',
        claim: (v) => `há ${v} escolhas possíveis.`,
        answer: a, wrong: [choose(n, 3), n ** 3, n + (n - 1) + (n - 2), 3 * n], fmt: dec, step: n,
        explanation: `São funções diferentes: ${n} opções para presidente, ${n - 1} para vice e ${n - 2} para secretário. ${n} x ${n - 1} x ${n - 2} = ${dec(a)}.`,
      }
    },
  },
  {
    id: 'senha', topicId: 'raciocinio', assunto: 'Princípio da contagem', tip: 'Sem repetir, as opções caem uma a uma.',
    make: (r) => {
      const d = r.int(5, 9), k = r.int(2, 4)
      let a = 1
      for (let i = 0; i < k; i++) a *= d - i
      return {
        setup: `Uma senha de ${k} posições usa apenas os algarismos de 1 a ${d}, sem repetição.`,
        ask: 'O número de senhas possíveis é:',
        claim: (v) => `existem ${v} senhas possíveis.`,
        answer: a, wrong: [d ** k, choose(d, k), d * k, a / (d - k + 1)], fmt: dec, step: d,
        explanation: `A primeira posição tem ${d} opções, e cada uma das seguintes tem uma a menos: o produto é ${dec(a)}. Com repetição, seriam ${dec(d ** k)}.`,
      }
    },
  },
  {
    id: 'regra3', topicId: 'raciocinio', assunto: 'Regra de três', tip: 'Mais gente, menos dias: grandezas inversas.',
    make: (r) => {
      const d2 = r.int(6, 15), f = r.int(2, 4), n1 = r.int(3, 8), n2 = n1 * f, d1 = d2 * f
      return {
        setup: `Trabalhando no mesmo ritmo, ${n1} servidores digitalizam um arquivo em ${d1} dias.`,
        ask: `No mesmo ritmo, ${n2} servidores digitalizariam esse arquivo em:`,
        claim: (v) => `no mesmo ritmo, ${n2} servidores digitalizariam esse arquivo em ${v}.`,
        answer: d2, wrong: [d1 * f, d1 - (n2 - n1), d2 + f, d1], fmt: unit('dias'), step: 1,
        explanation: `As grandezas são inversas: ${n1} x ${d1} = ${n1 * d1} dias de trabalho de um servidor. Divididos por ${n2}, são ${d2} dias.`,
      }
    },
  },
  {
    id: 'regra3c', topicId: 'raciocinio', assunto: 'Regra de três', tip: 'Ache a produção de uma máquina em uma hora.',
    make: (r) => {
      const m1 = r.int(2, 5), h1 = r.int(2, 6), u = r.int(3, 12) * 10, m2 = m1 + r.int(1, 4), h2 = h1 + r.int(1, 3)
      return {
        setup: `Com o mesmo rendimento, ${m1} impressoras produzem ${dec(m1 * h1 * u)} páginas em ${h1} horas.`,
        ask: `Em ${h2} horas, ${m2} impressoras iguais produzem:`,
        claim: (v) => `em ${h2} horas, ${m2} impressoras iguais produzem ${v}.`,
        answer: m2 * h2 * u, wrong: [m2 * h1 * u, m1 * h2 * u, (m1 + h2) * u, m1 * h1 * u + m2 * h2], fmt: unit('páginas'), step: u,
        explanation: `Uma impressora faz ${u} páginas por hora. Então ${m2} x ${h2} x ${u} = ${dec(m2 * h2 * u)}.`,
      }
    },
  },
  {
    id: 'sucessivo', topicId: 'raciocinio', assunto: 'Porcentagem', tip: 'Percentuais seguidos se multiplicam, não se somam.',
    make: (r) => {
      const up = r.int(2, 8) * 5, down = r.int(1, 7) * 5, net = ((100 + up) * (100 - down)) / 100 - 100
      const word = (n: number) => (n === 0 ? 'não mudou' : `${n > 0 ? 'aumentou' : 'diminuiu'} ${pct(Math.abs(n))}`)
      return {
        setup: `O preço de um contrato subiu ${up}% e, depois, teve redução de ${down}% sobre o novo valor.`,
        ask: 'Em relação ao valor inicial, o preço:',
        claim: (v) => `em relação ao valor inicial, o preço ${v}.`,
        answer: net, wrong: [up - down, up + down, -net || 5, down - up], fmt: word, step: 2.5,
        explanation: `1,${String(up).padStart(2, '0')} x 0,${String(100 - down).padStart(2, '0')} = ${dec((100 + net) / 100, 4)}. A redução incide sobre o valor já aumentado, e por isso não basta somar e subtrair os percentuais.`,
      }
    },
  },
  {
    id: 'inversa', topicId: 'raciocinio', assunto: 'Porcentagem', tip: 'Para voltar, divida. Não desconte o mesmo percentual.',
    make: (r) => {
      const base = r.int(8, 60) * 100, p = r.one([10, 15, 20, 25, 30, 40]), total = (base * (100 + p)) / 100
      return {
        setup: `Depois de um reajuste de ${p}%, uma gratificação passou a valer ${brl(total)}.`,
        ask: 'Antes do reajuste, ela valia:',
        claim: (v) => `antes do reajuste, a gratificação valia ${v}.`,
        answer: base, wrong: [(total * (100 - p)) / 100, total - p, (total * p) / 100, base - (base * p) / 100], fmt: brl, step: 50,
        explanation: `${brl(total)} equivale a ${100 + p}% do valor antigo. ${dec(total)} / ${dec((100 + p) / 100)} = ${brl(base)}. Descontar ${p}% do valor novo daria outro resultado.`,
      }
    },
  },
  {
    id: 'conjuntos', topicId: 'raciocinio', assunto: 'Conjuntos', tip: 'União: soma dos dois menos a interseção.',
    make: (r) => {
      const both = r.int(5, 20), a = both + r.int(10, 40), b = both + r.int(10, 40), none = r.int(4, 25), total = a + b - both + none
      return {
        setup: `Entre ${total} candidatos, ${a} estudam Direito Constitucional, ${b} estudam Informática e ${both} estudam as duas matérias.`,
        ask: 'O número de candidatos que não estudam nenhuma das duas é:',
        claim: (v) => `${v} candidatos não estudam nenhuma das duas matérias.`,
        answer: none, wrong: [none + both, Math.abs(total - a - b), none + 2 * both, total - a], fmt: dec, step: 3,
        explanation: `Ao menos uma: ${a} + ${b} - ${both} = ${a + b - both}. Nenhuma: ${total} - ${a + b - both} = ${none}. Quem estuda as duas não pode ser contado duas vezes.`,
      }
    },
  },
  {
    id: 'partes', topicId: 'raciocinio', assunto: 'Divisão proporcional', tip: 'Some as partes e ache quanto vale cada uma.',
    make: (r) => {
      const [x, y, z] = r.one([[2, 3, 5], [1, 3, 4], [2, 3, 4], [3, 4, 5], [2, 5, 6], [1, 2, 5]]), k = r.int(4, 30) * 100, t = (x + y + z) * k
      return {
        setup: `Uma verba de ${brl(t)} será dividida entre três setores em partes diretamente proporcionais a ${x}, ${y} e ${z}.`,
        ask: 'O setor com a maior parte receberá:',
        claim: (v) => `o setor com a maior parte receberá ${v}.`,
        answer: z * k, wrong: [y * k, (x + y) * k + k / 2, t / 3, t / z], fmt: brl, step: k / 2,
        explanation: `São ${x + y + z} partes, e cada uma vale ${brl(k)}. A maior fica com ${z} x ${brl(k)} = ${brl(z * k)}.`,
      }
    },
  },
  {
    id: 'mmc', topicId: 'raciocinio', assunto: 'MMC e MDC', tip: 'Eventos que voltam a coincidir: mínimo múltiplo comum.',
    make: (r) => {
      const [a, b] = r.one([[6, 8], [8, 12], [9, 12], [10, 15], [12, 18], [6, 15], [10, 12], [12, 15], [15, 20], [14, 21]]), l = (a * b) / gcd(a, b)
      return {
        setup: `Um sistema faz cópia de segurança a cada ${a} horas e verificação de vírus a cada ${b} horas. As duas tarefas acabaram de ocorrer juntas.`,
        ask: 'Elas voltarão a ocorrer juntas daqui a:',
        claim: (v) => `elas voltarão a ocorrer juntas, pela primeira vez, daqui a ${v}.`,
        answer: l, wrong: [a * b, a + b, l * 3, gcd(a, b)], fmt: unit('horas'), step: a,
        explanation: `O primeiro múltiplo comum de ${a} e ${b} é ${l}. Multiplicar os dois números daria ${a * b}, que não é o menor.`,
      }
    },
  },
  {
    id: 'gavetas', topicId: 'raciocinio', assunto: 'Princípio das gavetas', tip: 'Imagine o pior caso e some um.',
    make: (r) => {
      const c = r.int(3, 7), k = r.int(3, 6), m = c * (k - 1) + 1
      return {
        setup: `Uma caixa tem muitas fichas de ${c} cores diferentes, com pelo menos ${k + 5} fichas de cada cor. As fichas são retiradas sem olhar.`,
        ask: `Para garantir ${k} fichas da mesma cor, o menor número de retiradas é:`,
        claim: (v) => `o menor número de retiradas que garante ${k} fichas da mesma cor é ${v}.`,
        answer: m, wrong: [c * k, m - 1, c * k + 1, c + k], fmt: dec, step: 1,
        explanation: `No pior caso, saem ${k - 1} fichas de cada cor: ${c} x ${k - 1} = ${m - 1}. A próxima completa ${k} de alguma cor, e o total é ${m}.`,
      }
    },
  },
  {
    id: 'juntos', topicId: 'raciocinio', assunto: 'Trabalho conjunto', tip: 'Some o que cada um faz em uma hora.',
    make: (r) => {
      const [a, b] = r.one([[3, 6], [4, 12], [6, 12], [10, 15], [12, 24], [6, 30], [20, 30], [8, 24], [5, 20], [15, 30]]), t = (a * b) / (a + b)
      return {
        setup: `Sozinha, Ana conclui um relatório em ${a} horas. Bruno, sozinho, conclui o mesmo relatório em ${b} horas.`,
        ask: 'Trabalhando juntos, sem mudar o ritmo, eles concluem em:',
        claim: (v) => `juntos, sem mudar o ritmo, eles concluem o relatório em ${v}.`,
        answer: t, wrong: [(a + b) / 2, a + b, b - a, t * 2], fmt: unit('horas'), step: 1,
        explanation: `Em uma hora, Ana faz 1/${a} e Bruno faz 1/${b}. Juntos: 1/${a} + 1/${b} = 1/${dec(t)}. O tempo é ${dec(t)} horas, menor que o de cada um.`,
      }
    },
  },

  // Estatística
  {
    id: 'media', topicId: 'estatistica', assunto: 'Média', tip: 'Total = média vezes quantidade.',
    make: (r) => {
      const n = r.int(4, 9), m = r.int(12, 40), nova = m + r.one([-2, -1, 1, 2, 3]), x = nova * (n + 1) - m * n
      return {
        setup: `A média de ocorrências em ${n} dias foi ${m}. Com o registro de mais um dia, a média passou a ${nova}.`,
        ask: 'O número de ocorrências registradas no último dia foi:',
        claim: (v) => `no último dia, foram registradas ${v} ocorrências.`,
        answer: x, wrong: [nova, m + nova, nova * n - m * (n - 1), x + n, x - n], fmt: dec, step: 2,
        explanation: `Total dos ${n} dias: ${n} x ${m} = ${n * m}. Total dos ${n + 1}: ${n + 1} x ${nova} = ${(n + 1) * nova}. A diferença, ${x}, é o último dia.`,
      }
    },
  },
  {
    id: 'ponderada', topicId: 'estatistica', assunto: 'Média ponderada', tip: 'Multiplique pelo peso e divida pela soma dos pesos.',
    make: (r) => {
      const a = r.int(8, 18) * 5, b = r.int(8, 18) * 5 + 5, p = r.int(1, 2), q = r.int(3, 4), v = (a * p + b * q) / (p + q)
      return {
        setup: `Em um concurso, a prova básica tem peso ${p} e a específica tem peso ${q}. Um candidato tirou ${a} na básica e ${b} na específica.`,
        ask: 'A média ponderada do candidato foi:',
        claim: (x) => `a média ponderada do candidato foi ${x}.`,
        answer: v, wrong: [(a + b) / 2, (a * q + b * p) / (p + q), (a * p + b * q) / 2, v + 2.5], fmt: dec, step: 1.5,
        explanation: `(${a} x ${p} + ${b} x ${q}) / ${p + q} = ${dec(v)}. O divisor é a soma dos pesos, e não o número de provas.`,
      }
    },
  },
  {
    id: 'mediana', topicId: 'estatistica', assunto: 'Mediana', tip: 'Ordene antes de achar o meio.',
    make: (r) => {
      const list: number[] = []
      while (list.length < 6) {
        const x = r.int(2, 40)
        if (!list.includes(x)) list.push(x)
      }
      const s = [...list].sort((a, b) => a - b), m = (s[2] + s[3]) / 2
      return {
        setup: `O número de atendimentos em seis dias foi: ${list.join(', ')}.`,
        ask: 'A mediana desse conjunto é:',
        claim: (v) => `a mediana desse conjunto é ${v}.`,
        answer: m, wrong: [(list[2] + list[3]) / 2, s[2], s[3], Math.round(sum(s) / 6)], fmt: dec, step: 1.5,
        explanation: `Em ordem: ${s.join(', ')}. Com seis valores, a mediana é a média dos dois centrais: (${s[2]} + ${s[3]}) / 2 = ${dec(m)}.`,
      }
    },
  },
  {
    id: 'variancia', topicId: 'estatistica', assunto: 'Variância', tip: 'Média dos quadrados dos desvios.',
    make: (r) => {
      const m = r.int(10, 30), d = r.int(1, 4), e = d + r.int(1, 3), data = [m - e, m - d, m, m + d, m + e], v = (2 * (d * d + e * e)) / 5
      return {
        setup: `Uma população tem os valores ${data.join(', ')}.`,
        ask: 'A variância populacional é:',
        claim: (x) => `a variância populacional é ${x}.`,
        answer: v, wrong: [(v * 5) / 4, (2 * (d + e)) / 5, v * 5, m], fmt: dec, step: 1,
        explanation: `A média é ${m}. Os desvios ao quadrado somam ${2 * (d * d + e * e)}, e a divisão é por 5, o tamanho da população: ${dec(v)}. Dividir por 4 daria a variância amostral.`,
      }
    },
  },
  {
    id: 'transforma', topicId: 'estatistica', assunto: 'Variância', tip: 'Somar não muda a variância. Multiplicar muda ao quadrado.',
    make: (r) => {
      const v = r.int(2, 12), k = r.int(2, 5), c = r.int(3, 20)
      return {
        setup: `A variável X tem variância ${v}. Define-se Y = ${k}X + ${c}.`,
        ask: 'A variância de Y é:',
        claim: (x) => `a variância de Y é ${x}.`,
        answer: k * k * v, wrong: [k * v, k * k * v + c, k * v + c, v + c], fmt: dec, step: k,
        explanation: `A constante ${c} desloca os dados e não muda a dispersão. O fator ${k} entra ao quadrado: ${k}² x ${v} = ${k * k * v}.`,
      }
    },
  },
  {
    id: 'cv', topicId: 'estatistica', assunto: 'Coeficiente de variação', tip: 'Desvio padrão dividido pela média.',
    make: (r) => {
      const c = r.int(1, 8) * 5, m = r.int(2, 12) * 20, s = (m * c) / 100
      return {
        setup: `O tempo de atendimento tem média de ${m} minutos e desvio padrão de ${dec(s)} minutos.`,
        ask: 'O coeficiente de variação é:',
        claim: (v) => `o coeficiente de variação do tempo de atendimento é ${v}.`,
        answer: c, wrong: [(s * s) / m, m / s, c * 2, s], fmt: pct, step: 2.5,
        explanation: `${dec(s)} / ${m} = ${dec(c / 100)}, ou ${c}%. O numerador é o desvio padrão, e não a variância.`,
      }
    },
  },
  {
    id: 'urna', topicId: 'estatistica', assunto: 'Probabilidade', tip: 'Sem reposição, o total cai a cada retirada.',
    make: (r) => {
      const [a, b] = r.one([[3, 2], [4, 6], [6, 4], [2, 3], [5, 11], [10, 6], [6, 10], [7, 8], [9, 7], [4, 12], [5, 20], [15, 10]]), n = a + b
      const p = (100 * a * (a - 1)) / (n * (n - 1))
      return {
        setup: `Uma pasta tem ${a} processos urgentes e ${b} comuns. Dois são sorteados ao acaso, sem reposição.`,
        ask: 'A probabilidade de os dois serem urgentes é, aproximadamente:',
        claim: (v) => `a probabilidade de os dois processos serem urgentes é de aproximadamente ${v}.`,
        answer: p, wrong: [(100 * a * a) / (n * n), (100 * a) / n, (100 * b * (b - 1)) / (n * (n - 1)), (100 * 2) / n], fmt: (x) => `${dec(x, 1)}%`, step: 7.3,
        explanation: `${a}/${n} x ${a - 1}/${n - 1} = ${dec(p, 1)}%. Na segunda retirada, há um processo urgente a menos e um processo a menos no total.`,
      }
    },
  },
  {
    id: 'pelomenos', topicId: 'estatistica', assunto: 'Probabilidade', tip: 'Ao menos um: 100% menos a chance de nenhum.',
    make: (r) => {
      const p = r.int(1, 8) * 10, q = r.int(1, 8) * 10, v = 100 - ((100 - p) * (100 - q)) / 100
      return {
        setup: `Dois alarmes independentes detectam uma invasão com probabilidades de ${p}% e ${q}%.`,
        ask: 'A probabilidade de ao menos um deles detectar a invasão é:',
        claim: (x) => `a probabilidade de ao menos um dos alarmes detectar a invasão é de ${x}.`,
        answer: v, wrong: [Math.min(99, p + q), (p * q) / 100, 100 - v, Math.max(p, q)], fmt: pct, step: 4,
        explanation: `Nenhum detecta: ${100 - p}% x ${100 - q}% = ${dec(100 - v)}%. Ao menos um: 100% - ${dec(100 - v)}% = ${dec(v)}%.`,
      }
    },
  },
  {
    id: 'bayes', topicId: 'estatistica', assunto: 'Probabilidade condicional', tip: 'Conte em 1.000 casos e compare só os que interessam.',
    make: (r) => {
      const d = r.int(1, 4) * 10, s = r.one([80, 90]), f = r.one([5, 10, 20]), t = d * s * 0.1, g = (100 - d) * f * 0.1, v = (100 * t) / (t + g)
      return {
        setup: `Em um lote, ${d}% das declarações têm fraude. Um filtro alerta ${s}% das que têm fraude e, por engano, ${f}% das que não têm.`,
        ask: 'Se o filtro alertou, a probabilidade de a declaração ter fraude é, aproximadamente:',
        claim: (x) => `se o filtro alertou, a probabilidade de a declaração ter fraude é de aproximadamente ${x}.`,
        answer: v, wrong: [s, (d * s) / 100, 100 - f, 100 - v], fmt: (x) => `${dec(x, 1)}%`, step: 6.1,
        explanation: `Em 1.000 declarações, ${d * 10} têm fraude e ${dec(t)} delas são alertadas. Das outras ${1000 - d * 10}, ${dec(g)} são alertadas por engano. ${dec(t)} / ${dec(t + g)} = ${dec(v, 1)}%.`,
      }
    },
  },
  {
    id: 'binomial', topicId: 'estatistica', assunto: 'Distribuição binomial', tip: 'Média np e variância np(1 - p).',
    make: (r) => {
      const n = r.int(2, 20) * 50, p = r.one([10, 20, 30, 40]), v = (n * p * (100 - p)) / 10000
      return {
        setup: `Cada um de ${n} recursos tem, de forma independente, ${p}% de chance de ser aceito.`,
        ask: 'A variância do número de recursos aceitos é:',
        claim: (x) => `a variância do número de recursos aceitos é ${x}.`,
        answer: v, wrong: [(n * p) / 100, (n * (100 - p)) / 100, Math.sqrt(v), (n * p * p) / 10000], fmt: dec, step: n / 50,
        explanation: `É uma binomial: ${n} x ${dec(p / 100)} x ${dec(1 - p / 100)} = ${dec(v)}. O produto ${n} x ${dec(p / 100)} = ${dec((n * p) / 100)} é a média.`,
      }
    },
  },
  {
    id: 'erropadrao', topicId: 'estatistica', assunto: 'Amostragem', tip: 'Erro padrão: desvio dividido pela raiz de n.',
    make: (r) => {
      const k = r.int(4, 12), n = k * k, e = r.int(1, 6), s = e * k
      return {
        setup: `Uma população tem desvio padrão ${s}. Retira-se uma amostra aleatória de ${n} elementos, com reposição.`,
        ask: 'O erro padrão da média amostral é:',
        claim: (v) => `o erro padrão da média amostral é ${v}.`,
        answer: e, wrong: [s / n, s, (s * s) / n, e * 2], fmt: (x) => dec(x, 3), step: 0.5,
        explanation: `${s} / √${n} = ${s} / ${k} = ${e}. O desvio padrão é dividido pela raiz do tamanho da amostra, e não pelo tamanho.`,
      }
    },
  },
  {
    id: 'zscore', topicId: 'estatistica', assunto: 'Distribuição normal', tip: 'Quantos desvios padrão o valor está da média.',
    make: (r) => {
      const m = r.int(40, 80), s = r.int(2, 10), z = r.one([-2, -1.5, 0.5, 1, 1.5, 2, 2.5]), x = m + z * s
      return {
        setup: `As notas de uma prova seguem distribuição normal com média ${m} e desvio padrão ${s}. Um candidato tirou ${dec(x)}.`,
        ask: 'A nota padronizada (escore z) desse candidato é:',
        claim: (v) => `a nota padronizada (escore z) desse candidato é ${v}.`,
        answer: z, wrong: [-z, z + 1, z * 2, z - 1, (x - m) / (s * s)], fmt: dec, step: 0.75,
        explanation: `(${dec(x)} - ${m}) / ${s} = ${dec(z)}. Sinal negativo indica nota abaixo da média.`,
      }
    },
  },

  // Matemática Financeira
  {
    id: 'jsimples', topicId: 'financeira', assunto: 'Juros simples', tip: 'No juro simples, a base é sempre o capital inicial.',
    make: (r) => {
      const c = r.int(4, 40) * 500, i = r.int(1, 5), n = r.int(4, 18), j = (c * i * n) / 100
      return {
        setup: `Um capital de ${brl(c)} foi aplicado a juros simples de ${i}% ao mês por ${n} meses.`,
        ask: 'O montante ao fim do prazo é:',
        claim: (v) => `o montante ao fim do prazo é de ${v}.`,
        answer: c + j, wrong: [j, c * (1 + i / 100) ** n, c + (c * i * (n - 1)) / 100, c + (c * i) / 100], fmt: brl, step: (c * i) / 100,
        explanation: `Juros: ${dec(c)} x ${dec(i / 100)} x ${n} = ${brl(j)}. Montante: capital mais juros, ${brl(c + j)}.`,
      }
    },
  },
  {
    id: 'jcomp', topicId: 'financeira', assunto: 'Juros compostos', tip: 'Cada período rende sobre o saldo do anterior.',
    make: (r) => {
      const c = r.int(2, 30) * 1000, i = r.one([5, 10, 20]), n = r.int(2, 3), m = c * (1 + i / 100) ** n
      return {
        setup: `Um capital de ${brl(c)} foi aplicado a juros compostos de ${i}% ao ano por ${n} anos.`,
        ask: 'O montante ao fim do prazo é:',
        claim: (v) => `o montante ao fim do prazo é de ${v}.`,
        answer: m, wrong: [c * (1 + (i * n) / 100), m - c, c * (1 + i / 100) ** (n + 1), c * (1 + i / 100) ** (n - 1)], fmt: brl, step: c / 20,
        explanation: `${dec(c)} x ${dec(1 + i / 100)} elevado a ${n} = ${brl(m)}. Em juros simples, o montante seria ${brl(c * (1 + (i * n) / 100))}.`,
      }
    },
  },
  {
    id: 'desconto', topicId: 'financeira', assunto: 'Desconto comercial', tip: 'O desconto comercial incide sobre o valor nominal.',
    make: (r) => {
      const n = r.int(4, 40) * 500, i = r.int(1, 5), t = r.int(2, 8), d = (n * i * t) / 100
      return {
        setup: `Um título de valor nominal ${brl(n)} foi descontado ${t} meses antes do vencimento, à taxa de desconto comercial simples de ${i}% ao mês.`,
        ask: 'O valor recebido pelo portador foi:',
        claim: (v) => `o portador recebeu ${v}.`,
        answer: n - d, wrong: [n / (1 + (i * t) / 100), d, n + d, n - (n * i) / 100], fmt: brl, step: (n * i) / 100,
        explanation: `Desconto: ${dec(n)} x ${dec(i / 100)} x ${t} = ${brl(d)}. Recebido: ${brl(n - d)}. Dividir por ${dec(1 + (i * t) / 100)} daria o desconto racional.`,
      }
    },
  },
  {
    id: 'real', topicId: 'financeira', assunto: 'Taxa real', tip: 'Divida os fatores. Não subtraia as taxas.',
    make: (r) => {
      const inf = r.one([2, 4, 5, 6, 8, 10]), real = r.int(2, 10), nom = ((100 + inf) * (100 + real)) / 100 - 100
      return {
        setup: `Uma aplicação rendeu ${dec(nom)}% no ano, com inflação de ${inf}% no mesmo período.`,
        ask: 'A taxa real de juros foi:',
        claim: (v) => `a taxa real de juros foi de ${v}.`,
        answer: real, wrong: [nom - inf, nom + inf, ((100 + nom) * (100 + inf)) / 100 - 100, real + 1], fmt: pct, step: 0.5,
        explanation: `${dec(1 + nom / 100, 4)} / ${dec(1 + inf / 100)} = ${dec(1 + real / 100)}, ou ${real}%. Subtrair as taxas dá só uma aproximação.`,
      }
    },
  },
  {
    id: 'efetiva', topicId: 'financeira', assunto: 'Taxa nominal e efetiva', tip: 'Divida a nominal pelos períodos e capitalize.',
    make: (r) => {
      const [m, name] = r.one<[number, string]>([[2, 'semestral'], [4, 'trimestral'], [12, 'mensal']]), s = r.int(1, 24 / m), nom = s * m
      const e = (1 + s / 100) ** m * 100 - 100
      return {
        setup: `Um empréstimo cobra taxa nominal de ${nom}% ao ano, com capitalização ${name}.`,
        ask: 'A taxa efetiva anual é:',
        claim: (v) => `a taxa efetiva anual é de ${v}.`,
        answer: e, wrong: [nom, s, ((1 + nom / 100) ** 2 - 1) * 100, nom + s], fmt: pct, step: 1,
        explanation: `A taxa do período é ${nom}% / ${m} = ${s}%. ${dec(1 + s / 100)} elevado a ${m} = ${dec(1 + e / 100, 4)}, ou ${dec(e)}% ao ano, acima da taxa nominal.`,
      }
    },
  },
  {
    id: 'sac', topicId: 'financeira', assunto: 'Sistema SAC', tip: 'Amortização constante e juros sobre o saldo.',
    make: (r) => {
      const n = r.one([10, 12, 20]), a = r.int(2, 15) * 100, c = a * n, i = r.int(1, 4), k = r.int(3, 7), saldo = c - a * (k - 1), j = (saldo * i) / 100
      return {
        setup: `Um financiamento de ${brl(c)} será pago em ${n} prestações mensais pelo SAC, com juros de ${i}% ao mês.`,
        ask: `O valor da ${k}ª prestação é:`,
        claim: (v) => `o valor da ${k}ª prestação é de ${v}.`,
        answer: a + j, wrong: [a + (c * i) / 100, a + ((saldo - a) * i) / 100, a, j], fmt: brl, step: (a * i) / 100,
        explanation: `Amortização: ${brl(a)}. Antes da ${k}ª prestação, o saldo é ${brl(saldo)}, e os juros são ${brl(j)}. Prestação: ${brl(a + j)}.`,
      }
    },
  },
  {
    id: 'prazo', topicId: 'financeira', assunto: 'Juros simples', tip: 'Tempo = juros divididos pelo juro de um período.',
    make: (r) => {
      const i = r.one([2, 4, 5, 10]), n = r.int(5, 24), c = r.int(4, 40) * 250, m = c * (1 + (i * n) / 100)
      return {
        setup: `Um capital de ${brl(c)}, a juros simples de ${i}% ao mês, transformou-se em ${brl(m)}.`,
        ask: 'O prazo da aplicação foi de:',
        claim: (v) => `o prazo da aplicação foi de ${v}.`,
        answer: n, wrong: [n + 1, n - 1, n * 2, Math.round(m / ((c * i) / 100))], fmt: unit('meses'), step: 2,
        explanation: `Juros: ${brl(m - c)}. Juro de um mês: ${brl((c * i) / 100)}. A divisão dá ${n} meses.`,
      }
    },
  },

  // Contabilidade
  {
    id: 'pl', topicId: 'contabilidade', assunto: 'Equação patrimonial', tip: 'Patrimônio líquido = ativo menos passivo exigível.',
    make: (r) => {
      const cx = r.int(5, 40) * 1000, est = r.int(5, 60) * 1000, im = r.int(20, 120) * 1000, forn = r.int(3, 20) * 1000, emp = r.int(2, 25) * 1000, a = cx + est + im
      return {
        setup: `Uma empresa tem caixa de ${brl(cx)}, estoques de ${brl(est)}, imobilizado de ${brl(im)}, fornecedores a pagar de ${brl(forn)} e empréstimos a pagar de ${brl(emp)}.`,
        ask: 'O patrimônio líquido é:',
        claim: (v) => `o patrimônio líquido é de ${v}.`,
        answer: a - forn - emp, wrong: [a, a - forn, a + forn + emp, cx + est - forn - emp + im / 2], fmt: brl, step: 1000,
        explanation: `Ativo: ${brl(a)}. Passivo exigível: ${brl(forn + emp)}. Patrimônio líquido: ${brl(a - forn - emp)}.`,
      }
    },
  },
  {
    id: 'cmv', topicId: 'contabilidade', assunto: 'Custo das mercadorias vendidas', tip: 'CMV = estoque inicial + compras - estoque final.',
    make: (r) => {
      const ei = r.int(5, 40) * 1000, c = r.int(30, 90) * 1000, ef = r.int(4, 30) * 1000
      return {
        setup: `No período, o estoque inicial era de ${brl(ei)}, as compras líquidas somaram ${brl(c)} e o estoque final foi de ${brl(ef)}.`,
        ask: 'O custo das mercadorias vendidas foi:',
        claim: (v) => `o custo das mercadorias vendidas foi de ${v}.`,
        answer: ei + c - ef, wrong: [ei + c + ef, c - ef, c + ef - ei, ei + c], fmt: brl, step: 1000,
        explanation: `${dec(ei)} + ${dec(c)} - ${dec(ef)} = ${brl(ei + c - ef)}. O que sobrou no estoque ainda não foi vendido.`,
      }
    },
  },
  {
    id: 'lucrobruto', topicId: 'contabilidade', assunto: 'Demonstração do resultado', tip: 'Lucro bruto: receita líquida menos o custo. Despesa vem depois.',
    make: (r) => {
      const v = r.int(80, 300) * 1000, dv = r.int(2, 12) * 1000, t = r.int(5, 20) * 1000, cm = r.int(30, 50) * 1000, d = r.int(3, 15) * 1000
      return {
        setup: `Uma empresa teve vendas brutas de ${brl(v)}, devoluções de ${brl(dv)}, tributos sobre vendas de ${brl(t)}, custo das mercadorias vendidas de ${brl(cm)} e despesas administrativas de ${brl(d)}.`,
        ask: 'O lucro bruto foi:',
        claim: (x) => `o lucro bruto foi de ${x}.`,
        answer: v - dv - t - cm, wrong: [v - dv - t - cm - d, v - cm, v - dv - t, v - t - cm], fmt: brl, step: 1000,
        explanation: `Receita líquida: ${brl(v - dv - t)}. Menos o custo, ${brl(v - dv - t - cm)}. As despesas administrativas só entram depois do lucro bruto.`,
      }
    },
  },
  {
    id: 'deprec', topicId: 'contabilidade', assunto: 'Depreciação', tip: 'Tire o valor residual antes de dividir pela vida útil.',
    make: (r) => {
      const n = r.one([5, 8, 10]), q = r.int(3, 15) * 1000, res = r.int(2, 12) * 1000, c = q * n + res, k = r.int(2, 4)
      return {
        setup: `Um equipamento custou ${brl(c)}, tem valor residual de ${brl(res)} e vida útil de ${n} anos. A depreciação é linear.`,
        ask: `Ao fim de ${k} anos de uso, o valor contábil do equipamento é:`,
        claim: (v) => `ao fim de ${k} anos de uso, o valor contábil do equipamento é de ${v}.`,
        answer: c - k * q, wrong: [c - (k * c) / n, c - res - k * q, k * q, c - (k - 1) * q], fmt: brl, step: 500,
        explanation: `Depreciação anual: (${dec(c)} - ${dec(res)}) / ${n} = ${brl(q)}. Em ${k} anos, ${brl(k * q)}. Valor contábil: ${brl(c - k * q)}.`,
      }
    },
  },
  {
    id: 'customedio', topicId: 'contabilidade', assunto: 'Avaliação de estoques', tip: 'Custo total dividido pelas unidades.',
    make: (r) => {
      const k = r.int(1, 4) * 50, p = r.int(5, 20) * 2, d = r.int(1, 5) * 2, media = p + d / 2, v = r.int(2, 9) * 10
      return {
        setup: `O estoque tinha ${k} unidades a ${brl(p)} cada. Foram compradas mais ${k} unidades a ${brl(p + d)} cada. Depois, foram vendidas ${v} unidades.`,
        ask: 'Pelo custo médio ponderado, o custo das unidades vendidas foi:',
        claim: (x) => `pelo custo médio ponderado, o custo das unidades vendidas foi de ${x}.`,
        answer: v * media, wrong: [v * p, v * (p + d), v * (p + d + 1), v * (p - 1)], fmt: brl, step: v,
        explanation: `Custo médio: (${k} x ${p} + ${k} x ${p + d}) / ${2 * k} = ${brl(media)}. Vendidas: ${v} x ${dec(media)} = ${brl(v * media)}.`,
      }
    },
  },
  {
    id: 'peps', topicId: 'contabilidade', assunto: 'Avaliação de estoques', tip: 'PEPS: o que entrou primeiro sai primeiro.',
    make: (r) => {
      const a = r.int(3, 9) * 10, b = r.int(5, 10) * 10, p = r.int(10, 30), q = p + r.int(2, 8), x = r.int(1, b / 10 - 1) * 10, v = a + x
      const ans = a * p + x * q
      return {
        setup: `O estoque recebeu ${a} unidades a ${brl(p)} e, depois, ${b} unidades a ${brl(q)}. Em seguida, foram vendidas ${v} unidades.`,
        ask: 'Pelo método PEPS, o custo das unidades vendidas foi:',
        claim: (w) => `pelo método PEPS, o custo das unidades vendidas foi de ${w}.`,
        answer: ans, wrong: [v * p, v * q, Math.min(b, v) * q + Math.max(0, v - b) * p, (v * (a * p + b * q)) / (a + b)], fmt: brl, step: a,
        explanation: `Saem primeiro as ${a} unidades de ${brl(p)} e, depois, ${x} de ${brl(q)}: ${dec(a * p)} + ${dec(x * q)} = ${brl(ans)}.`,
      }
    },
  },
  {
    id: 'liquidez', topicId: 'contabilidade', assunto: 'Índices de liquidez', tip: 'Liquidez seca tira os estoques.',
    make: (r) => {
      const pc = r.int(2, 20) * 10000, s = r.int(6, 14) / 10, e = r.int(2, 8) / 10, ac = pc * (s + e)
      return {
        setup: `Uma empresa tem ativo circulante de ${brl(ac)}, dos quais ${brl(pc * e)} em estoques, e passivo circulante de ${brl(pc)}.`,
        ask: 'O índice de liquidez seca é:',
        claim: (v) => `o índice de liquidez seca é ${v}.`,
        answer: s, wrong: [s + e, e, 1 / s, s + 2 * e], fmt: dec, step: 0.15,
        explanation: `(${dec(ac)} - ${dec(pc * e)}) / ${dec(pc)} = ${dec(s)}. Com os estoques, seria a liquidez corrente, ${dec(s + e)}.`,
      }
    },
  },
  {
    id: 'ccl', topicId: 'contabilidade', assunto: 'Capital circulante líquido', tip: 'Ativo circulante menos passivo circulante.',
    make: (r) => {
      const ac = r.int(50, 150) * 1000, pc = r.int(20, 45) * 1000, anc = r.int(40, 200) * 1000, pnc = r.int(10, 39) * 1000
      return {
        setup: `O balanço mostra ativo circulante de ${brl(ac)}, ativo não circulante de ${brl(anc)}, passivo circulante de ${brl(pc)} e passivo não circulante de ${brl(pnc)}.`,
        ask: 'O capital circulante líquido é:',
        claim: (v) => `o capital circulante líquido é de ${v}.`,
        answer: ac - pc, wrong: [ac + anc - pc - pnc, ac - pc - pnc, ac + pc, anc - pnc], fmt: brl, step: 1000,
        explanation: `${dec(ac)} - ${dec(pc)} = ${brl(ac - pc)}. Os grupos não circulantes não entram. Ativo total menos passivo total daria o patrimônio líquido.`,
      }
    },
  },

  // Física
  {
    id: 'kmh', topicId: 'fisica', assunto: 'Conversão de velocidade', tip: 'De km/h para m/s, divida por 3,6.',
    make: (r) => {
      const v = r.int(3, 11) * 5, k = v * 3.6, t = r.int(2, 9)
      return {
        setup: `Um veículo trafega a ${dec(k)} km/h, com velocidade constante.`,
        ask: `Em ${t} segundos, ele percorre:`,
        claim: (x) => `em ${t} segundos, ele percorre ${x}.`,
        answer: v * t, wrong: [k * t, k * 3.6 * t, v, (v * t) / 2], fmt: unit('m'), step: v,
        explanation: `${dec(k)} / 3,6 = ${v} m/s. Em ${t} s: ${v} x ${t} = ${v * t} m.`,
      }
    },
  },
  {
    id: 'vmedia', topicId: 'fisica', assunto: 'Velocidade média', tip: 'Distância total dividida pelo tempo total.',
    make: (r) => {
      const a = r.int(3, 9) * 10, b = a + r.int(1, 5) * 10, h = (2 * a * b) / (a + b)
      return {
        setup: `Um caminhão percorreu a primeira metade do trajeto a ${a} km/h e a segunda metade a ${b} km/h.`,
        ask: 'A velocidade média em todo o trajeto foi, aproximadamente:',
        claim: (x) => `a velocidade média em todo o trajeto foi de aproximadamente ${x}.`,
        answer: h, wrong: [(a + b) / 2, a, b, (a + b) / 2 + 5, h - 5], fmt: (x) => `${dec(x, 1)} km/h`, step: 4,
        explanation: `As distâncias são iguais, mas os tempos não. 2 x ${a} x ${b} / (${a} + ${b}) = ${dec(h, 1)} km/h, menos que a média simples, porque ele passa mais tempo na velocidade menor.`,
      }
    },
  },
  {
    id: 'frenagem', topicId: 'fisica', assunto: 'Frenagem', tip: 'A distância cresce com o quadrado da velocidade.',
    make: (r) => {
      const v = r.int(2, 8) * 5, a = r.one([4, 5, 8, 10]), d = (v * v) / (2 * a)
      return {
        setup: `Um automóvel a ${dec(v * 3.6)} km/h freia com desaceleração constante de ${a} m/s² até parar.`,
        ask: 'A distância percorrida durante a frenagem é:',
        claim: (x) => `a distância percorrida durante a frenagem é de ${x}.`,
        answer: d, wrong: [(v * v) / a, v / a, (v * 3.6) / a, v * 2, d + v], fmt: unit('m'), step: 5,
        explanation: `A velocidade é ${v} m/s. Por Torricelli: ${v}² / (2 x ${a}) = ${dec(d)} m.`,
      }
    },
  },
  {
    id: 'parada', topicId: 'fisica', assunto: 'Frenagem', tip: 'Parada = reação mais frenagem.',
    make: (r) => {
      const v = r.int(2, 7) * 5, a = r.one([4, 5, 8]), t = r.one([1, 2]), f = (v * v) / (2 * a)
      return {
        setup: `Um motorista a ${dec(v * 3.6)} km/h vê um obstáculo e leva ${t} s para acionar o freio. Depois, o carro desacelera a ${a} m/s² até parar.`,
        ask: 'A distância total, do momento em que vê o obstáculo até parar, é:',
        claim: (x) => `a distância total, do momento em que ele vê o obstáculo até parar, é de ${x}.`,
        answer: v * t + f, wrong: [f, v * t, v * t + 2 * f, f + v * 3.6 * t], fmt: unit('m'), step: 5,
        explanation: `Na reação, o carro segue a ${v} m/s por ${t} s: ${v * t} m. Na frenagem, ${v}² / (2 x ${a}) = ${dec(f)} m. Total: ${dec(v * t + f)} m.`,
      }
    },
  },
  {
    id: 'cinetica', topicId: 'fisica', assunto: 'Energia cinética', tip: 'Metade da massa vezes a velocidade ao quadrado.',
    make: (r) => {
      const m = r.int(8, 20) * 100, v = r.int(2, 6) * 5, e = (m * v * v) / 2000
      return {
        setup: `Um veículo de ${dec(m)} kg trafega a ${dec(v * 3.6)} km/h.`,
        ask: 'A energia cinética do veículo é:',
        claim: (x) => `a energia cinética do veículo é de ${x}.`,
        answer: e, wrong: [e * 2, (m * v) / 2000, (m * v) / 1000, e / 2], fmt: unit('kJ'), step: e / 4,
        explanation: `${v} m/s. Energia: ${dec(m)} x ${v}² / 2 = ${dec(e * 1000)} J, ou ${dec(e)} kJ.`,
      }
    },
  },
  {
    id: 'colisao', topicId: 'fisica', assunto: 'Quantidade de movimento', tip: 'Antes e depois da batida, a soma de m x v é a mesma.',
    make: (r) => {
      const m = r.int(8, 15) * 100, k = r.int(1, 4), vf = r.int(2, 6), v = vf * (1 + k)
      return {
        setup: `Um carro de ${dec(m)} kg, a ${v} m/s, bate na traseira de um veículo parado de ${dec(m * k)} kg, e os dois seguem presos um ao outro. Despreze o atrito.`,
        ask: 'Logo após a colisão, a velocidade do conjunto é:',
        claim: (x) => `logo após a colisão, a velocidade do conjunto é de ${x}.`,
        answer: vf, wrong: [v / 2, v, v / k, vf * 2, vf + 1], fmt: unit('m/s'), step: 1,
        explanation: `${dec(m)} x ${v} = (${dec(m)} + ${dec(m * k)}) x velocidade final. O resultado é ${vf} m/s. A massa em movimento aumentou, e a velocidade caiu.`,
      }
    },
  },
  {
    id: 'forca', topicId: 'fisica', assunto: 'Leis de Newton', tip: 'Ache a aceleração e multiplique pela massa.',
    make: (r) => {
      const m = r.int(8, 20) * 100, a = r.int(1, 5), t = r.int(3, 8), v = a * t
      return {
        setup: `Um veículo de ${dec(m)} kg parte do repouso e, com aceleração constante, atinge ${v} m/s em ${t} s.`,
        ask: 'A força resultante sobre o veículo é:',
        claim: (x) => `a força resultante sobre o veículo é de ${x}.`,
        answer: m * a, wrong: [m * v, m * 10, (m * a) / 2, m * t], fmt: unit('N'), step: m / 2,
        explanation: `Aceleração: ${v} / ${t} = ${a} m/s². Força: ${dec(m)} x ${a} = ${dec(m * a)} N.`,
      }
    },
  },
]

const byId = new Map(models.map((m) => [m.id, m]))

// Gerador com semente: os mesmos números saem sempre para o mesmo id
function rngOf(seed: number): Rng {
  let s = seed >>> 0
  const next = () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
    one: (list) => list[Math.floor(next() * list.length)],
  }
}

function build(model: Model, format: QuestionType, seed: number): Question {
  const r = rngOf(seed)
  const d = model.make(r)
  const answer = d.fmt(d.answer)
  const wrong: number[] = []
  const used = new Set([answer])
  // Negativo só aparece quando o próprio gabarito pode ser negativo
  const signed = d.fmt(-1) !== d.fmt(1) && d.answer < 0
  const add = (n: number) => {
    const text = d.fmt(n)
    if (wrong.length >= 4 || used.has(text) || !Number.isFinite(n) || (n <= 0 && !signed && !SIGNED.includes(model.id))) return
    used.add(text)
    wrong.push(n)
  }
  d.wrong.forEach(add)
  for (let i = 1; wrong.length < 4; i++) {
    add(d.answer + d.step * i)
    add(d.answer - d.step * i)
  }

  const common = {
    id: `gen-${model.id}-${format === 'true_false' ? 't' : 'm'}${seed}`,
    topicId: model.topicId,
    type: format,
    assunto: model.assunto,
    explanation: d.explanation,
    tip: model.tip,
  }
  if (format === 'true_false') {
    const right = r.int(0, 1) === 1
    return {
      ...common,
      timeLimit: 120,
      question: `Julgue o item: ${d.setup} Nesse caso, ${d.claim(right ? answer : d.fmt(r.one(wrong)))}`,
      options: [
        { key: 'C', text: 'Certo' },
        { key: 'E', text: 'Errado' },
      ],
      answer: right ? 'C' : 'E',
    }
  }
  // A posição do gabarito é sorteada. Em ordem crescente, ele ficaria quase sempre no meio.
  const order = [d.answer, ...wrong].map((n) => ({ n, luck: r.int(0, 999999) })).sort((a, b) => a.luck - b.luck || a.n - b.n)
  const options = order.map(({ n }, i) => ({ key: 'ABCDE'[i], text: d.fmt(n) }))
  return {
    ...common,
    timeLimit: 150,
    question: `${d.setup} ${d.ask}`,
    options,
    answer: options.find((o) => o.text === answer)!.key,
  }
}

// Modelos em que o resultado pode ser negativo
const SIGNED = ['sucessivo', 'zscore']

export function buildGenerated(id: string) {
  const match = /^gen-([a-z0-9]+)-([tm])(\d{1,9})$/.exec(id)
  const model = match && byId.get(match[1])
  return model ? build(model, match[2] === 't' ? 'true_false' : 'multiple_choice', Number(match[3])) : undefined
}

export { models }
