import { useState } from 'react'
import { questionById } from '../../data/questions'
import { useGameStore } from '../../store/useGameStore'

// Avisos de erro salvos no aparelho, prontos para copiar e enviar
export default function ReportsCard() {
  const reports = useGameStore((s) => s.reports)
  const clearReports = useGameStore((s) => s.clearReports)
  const [message, setMessage] = useState('')
  if (reports.length === 0) return null

  const text = reports
    .map((r) => `[${r.questionId}] ${r.reason} (${r.day})${r.note && `: ${r.note}`}\n${questionById(r.questionId)?.question ?? ''}`)
    .join('\n\n')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copiado. Cole em uma mensagem para a equipe.')
    } catch {
      setMessage('O navegador não deixou copiar. Selecione o texto abaixo.')
    }
  }

  return (
    <div className="side-widget-card" style={{ marginBottom: 16 }}>
      <span className="widget-title">🚩 Erros reportados ({reports.length})</span>
      <pre className="report-text">{text}</pre>
      <div className="report-reasons">
        <button type="button" onClick={copy}>
          Copiar avisos
        </button>
        <button type="button" onClick={clearReports}>
          Limpar
        </button>
      </div>
      <span role="status" style={{ fontSize: '0.78rem' }}>
        {message}
      </span>
    </div>
  )
}
