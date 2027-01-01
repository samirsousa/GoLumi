// Datas no formato AAAA-MM-DD, no fuso local do aparelho
export function localDay(date = new Date()) {
  return date.toLocaleDateString('sv-SE')
}

export function yesterday() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return localDay(d)
}

// Dias de calendário entre duas datas AAAA-MM-DD (hoje e ontem dão 1)
export function daysBetween(from: string, to: string) {
  const [fy, fm, fd] = from.split('-').map(Number)
  const [ty, tm, td] = to.split('-').map(Number)
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000)
}

// Segunda-feira da semana da data
export function weekStartOf(day: string) {
  const [y, m, d] = day.split('-').map(Number)
  return addDays(day, -((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7))
}

export function addDays(day: string, amount: number) {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + amount)).toISOString().slice(0, 10)
}
