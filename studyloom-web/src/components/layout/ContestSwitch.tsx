import { useState } from 'react'
import { areas, careerById, careersByArea } from '../../data/careers'
import { changeContest } from '../../hooks/useContest'
import { useGameStore } from '../../store/useGameStore'
import Icon from '../ui/Icon'

// Concurso atual e, ao tocar em Trocar, os outros por área
export default function ContestSwitch() {
  const current = careerById(useGameStore((s) => s.careerId))
  const [open, setOpen] = useState(false)

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>{current.title}</h2>
          <p>{current.status}</p>
        </div>
        <button type="button" className="quiet-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Fechar' : 'Trocar concurso'}
        </button>
      </div>
      {open &&
        areas.map((area) => (
          <div key={area.id}>
            <h3>{area.title}</h3>
            <ul className="link-list">
              {careersByArea(area.id).map((c) => {
                const active = c.id === current.id
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        if (!active) changeContest(c.id)
                        setOpen(false)
                      }}
                    >
                      <span>
                        {c.title}
                        <small>{c.status}</small>
                      </span>
                      {active ? <Icon name="check" size={18} /> : <Icon name="chevron" size={18} />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
    </section>
  )
}
