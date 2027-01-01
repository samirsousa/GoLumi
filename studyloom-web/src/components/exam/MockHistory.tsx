import { useState } from 'react'
import { careerById } from '../../data/careers'
import { useGameStore } from '../../store/useGameStore'
import { failures } from '../../utils/exam'
import ExamReport from './ExamReport'

// Simulados entregues, do mais novo ao mais antigo. No grátis, só o último.
export default function MockHistory() {
  const isPro = useGameStore((s) => s.isPro)
  const careerId = useGameStore((s) => s.careerId)
  const history = useGameStore((s) => s.mockHistory)
  const career = careerById(careerId)
  const mine = history.filter((h) => h.careerId === career.id).reverse()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (mine.length === 0) {
    return <p className="diagnosis-detail">Seu primeiro simulado aparece aqui, com a nota e o que treinar.</p>
  }
  const shown = isPro ? mine : mine.slice(0, 1)

  return (
    <div className="diagnosis-card">
      {shown.map((h, i) => {
        // Compara com o simulado anterior do mesmo tamanho
        const before = isPro ? mine.slice(i + 1).find((o) => o.full === h.full) : undefined
        const diff = before ? h.score - before.score : null
        return (
          <div key={mine.length - i}>
            <div className="diagnosis-row-top">
              <span>
                {h.full ? '📝 Completo' : '🏆 Rápido'} • {h.day.split('-').reverse().join('/')}
              </span>
              <span>
                {h.score} de {h.total}
              </span>
            </div>
            <div className="ach-progress-track">
              <div className="ach-progress-fill" style={{ width: `${Math.max(0, (h.score / h.total) * 100)}%` }} />
            </div>
            <div className="diagnosis-detail">
              {diff !== null &&
                (diff === 0
                  ? 'Mesma nota do anterior. '
                  : `${diff > 0 ? '▲' : '▼'} ${Math.abs(diff)} em relação ao anterior. `)}
              {h.full && career.fullExam &&
                (failures(career, h).length === 0 ? 'Atingiu todas as notas mínimas.' : 'Abaixo de alguma nota mínima.')}
            </div>
            <button
              type="button"
              className="report-link"
              aria-expanded={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {openIndex === i ? 'Fechar análise' : 'Ver análise'}
            </button>
            {openIndex === i && <ExamReport result={h} />}
          </div>
        )
      })}
      {!isPro && mine.length > 1 && (
        <p className="diagnosis-detail">
          Você tem mais {mine.length - 1} no histórico. A evolução completa faz parte do Pro.
        </p>
      )}
    </div>
  )
}
