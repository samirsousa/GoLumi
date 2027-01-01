import { useState } from 'react'
import { careerById } from '../../data/careers'
import { useGameStore } from '../../store/useGameStore'
import { localDay } from '../../utils/day'
import { downloadText } from '../../utils/download'
import { googleCalendarUrl, reminderIcs } from '../../utils/reminder'

// Lembrete diário pelo calendário do aluno. Nenhum dado sai do aparelho sem o clique dele.
export default function ReminderCard() {
  const career = careerById(useGameStore((s) => s.careerId))
  const [time, setTime] = useState('19:30')
  const today = localDay()
  const until = career.examDate && career.examDate >= today ? career.examDate : undefined
  const url = window.location.origin + import.meta.env.BASE_URL

  return (
    <div className="diagnosis-card">
      <span className="widget-title">⏰ Lembrete diário</span>
      <p className="exam-text">
        Coloque o horário de estudo no seu calendário, com aviso todos os dias{until && ' até a prova'}.
      </p>
      <label className="training-form">
        Horário
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </label>
      <div className="report-reasons">
        <a
          className="card-link"
          href={time ? googleCalendarUrl(today, time, url, until) : undefined}
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Agenda
        </a>
        <button
          type="button"
          disabled={!time}
          onClick={() => downloadText('studyloom-lembrete.ics', 'text/calendar', reminderIcs(today, time, url, until))}
        >
          Apple e Outlook (arquivo .ics)
        </button>
      </div>
    </div>
  )
}
