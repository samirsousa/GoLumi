import { addDays } from './day'

const TITLE = 'Estudar no Studyloom'

// Data e hora locais no formato de calendário: 20270101T193000
function stamp(day: string, time: string) {
  return `${day.replaceAll('-', '')}T${time.replace(':', '')}00`
}

function rule(until?: string) {
  return `RRULE:FREQ=DAILY${until ? `;UNTIL=${stamp(until, '23:59')}` : ''}`
}

function endTime(day: string, time: string) {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + 20
  const clock = `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
  return stamp(total >= 1440 ? addDays(day, 1) : day, clock)
}

// Evento diário com aviso na hora, até o dia da prova quando ela tem data
export function reminderIcs(day: string, time: string, url: string, until?: string) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Studyloom//Lembrete//PT-BR',
    'BEGIN:VEVENT',
    `UID:${crypto.randomUUID()}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART:${stamp(day, time)}`,
    `DTEND:${endTime(day, time)}`,
    rule(until),
    `SUMMARY:${TITLE}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${TITLE}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

export function googleCalendarUrl(day: string, time: string, url: string, until?: string) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: TITLE,
    dates: `${stamp(day, time)}/${endTime(day, time)}`,
    details: url,
    recur: rule(until),
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
