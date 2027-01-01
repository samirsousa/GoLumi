import { useState } from 'react'
import { useGameStore } from '../../store/useGameStore'
import { reportReasons } from '../../data/reports'

// Aviso de erro em uma questão. Fica salvo no aparelho e pode ser copiado no Perfil.
// TODO backend: enviar o aviso ao servidor.
export default function ReportError({ questionId }: { questionId: string }) {
  const reported = useGameStore((s) => s.reports.some((r) => r.questionId === questionId))
  const reportQuestion = useGameStore((s) => s.reportQuestion)
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')

  if (reported) return <p className="report-done">🚩 Aviso salvo. Para enviar, copie seus avisos no Perfil.</p>
  if (!open) {
    return (
      <button type="button" className="report-link" onClick={() => setOpen(true)}>
        🚩 Reportar erro nesta questão
      </button>
    )
  }
  return (
    <div className="report-box">
      <label>
        Detalhe, se quiser
        <input
          type="text"
          className="fit-input"
          maxLength={200}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <div className="report-reasons">
        {reportReasons.map((reason) => (
          <button key={reason} type="button" onClick={() => reportQuestion(questionId, reason, note.trim())}>
            {reason}
          </button>
        ))}
        <button type="button" onClick={() => setOpen(false)}>
          Cancelar
        </button>
      </div>
    </div>
  )
}
