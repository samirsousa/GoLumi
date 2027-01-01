import { useState } from 'react'
import { changeContest } from '../../hooks/useContest'
import { useGameStore } from '../../store/useGameStore'
import { areas, careerById, careersByArea } from '../../data/careers'

// Escolha do concurso no Perfil: primeiro a área, depois o concurso dela
export default function ContestSwitch() {
  const current = careerById(useGameStore((s) => s.careerId))
  const [areaId, setAreaId] = useState(current.areaId)

  return (
    <>
      <div className="section-block-title">
        <span>🎯 Meu Concurso</span>
      </div>
      <div className="contest-grid">
        {areas.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`contest-card${a.id === areaId ? ' active' : ''}`}
            aria-pressed={a.id === areaId}
            onClick={() => setAreaId(a.id)}
          >
            <img src={a.outfitImg} alt="" />
            <span className="contest-card-title">
              {a.icon} {a.title}
            </span>
            <span className="contest-card-state">{careersByArea(a.id).length} concursos</span>
          </button>
        ))}
      </div>
      <div className="contest-list">
        {careersByArea(areaId).map((c) => {
          const active = c.id === current.id
          return (
            <button
              key={c.id}
              type="button"
              className={`contest-row${active ? ' active' : ''}`}
              aria-pressed={active}
              onClick={() => {
                if (!active) changeContest(c.id)
              }}
            >
              <span className="contest-card-title">
                {c.icon} {c.title}
              </span>
              <span className="contest-card-state">{c.status}</span>
              <span className="contest-card-state">{active ? '✅ Trilha atual' : 'Trocar para esta trilha'}</span>
            </button>
          )
        })}
      </div>
    </>
  )
}
