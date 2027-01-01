import { useState, type ChangeEvent } from 'react'
import { exportBackup, importBackup, MAX_BACKUP_BYTES } from '../../store/backup'
import { localDay } from '../../utils/day'
import { downloadText } from '../../utils/download'

// Backup em arquivo. O progresso mora só neste aparelho até existir login.
export default function BackupCard() {
  const [message, setMessage] = useState('')

  async function restore(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    const text = file.size <= MAX_BACKUP_BYTES ? await file.text() : ''
    input.value = ''
    if (!window.confirm('Trocar o progresso deste aparelho pelo do arquivo? O atual será perdido.')) return
    setMessage(
      importBackup(text)
        ? 'Progresso recuperado.'
        : 'Este arquivo não é um backup válido do Studyloom. Nada foi alterado.',
    )
  }

  return (
    <div className="diagnosis-card">
      <span className="widget-title">💾 Backup do progresso</span>
      <p className="exam-text">
        Seu progresso fica só neste aparelho. Salve um arquivo para não perder nada ao trocar de celular ou limpar o
        navegador.
      </p>
      <div className="report-reasons">
        <button
          type="button"
          onClick={() => {
            downloadText(`studyloom-backup-${localDay()}.json`, 'application/json', exportBackup())
            setMessage('Arquivo salvo nos downloads.')
          }}
        >
          Salvar backup
        </button>
        <label className="card-link">
          Recuperar backup
          <input type="file" accept="application/json,.json" className="visually-hidden" onChange={restore} />
        </label>
      </div>
      <span role="status" className="diagnosis-detail">
        {message}
      </span>
    </div>
  )
}
