import type { CSSProperties } from 'react'

interface Props {
  stages: number
  done: number
  // Etapa que acabou de ser feita: a bolinha se preenche na tela
  fresh?: number
  // Matéria terminada agora: todas se preenchem em sequência
  all?: boolean
}

// Uma bolinha por etapa, como no cartão-resposta
export default function Bubbles({ stages, done, fresh, all = false }: Props) {
  return (
    <span className={`bubbles${all ? ' all' : ''}`} aria-hidden="true">
      {Array.from({ length: stages }, (_, i) => {
        const state = i < done ? 'filled' : i === done ? 'next' : ''
        return (
          <i key={i} className={`${state}${i + 1 === fresh ? ' fresh' : ''}`} style={{ '--i': i } as CSSProperties}>
            {i + 1}
          </i>
        )
      })}
    </span>
  )
}
