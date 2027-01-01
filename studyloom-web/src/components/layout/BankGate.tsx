import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { loadCareer, useBank } from '../../data/bankLoader'
import { careerById } from '../../data/careers'
import { useGameStore } from '../../store/useGameStore'

// Telas que podem citar questões de outros concursos: revisão, caderno e cópia do progresso
const NEEDS_ALL = ['/erros', '/perfil']

// Segura a tela até as questões do concurso chegarem. As dos outros concursos vêm em segundo plano.
export default function BankGate({ children }: { children: ReactNode }) {
  const career = careerById(useGameStore((s) => s.careerId))
  const { ready, all, failed } = useBank()
  const { pathname, search } = useLocation()
  const open = all || (ready.includes(career.id) && !NEEDS_ALL.includes(pathname) && !search.includes('modo=revisao'))

  useEffect(() => {
    loadCareer(career)
  }, [career])

  if (open) return children
  return (
    <section className="app-screen active" aria-busy={!failed}>
      {failed ? (
        <>
          <p className="exam-text">Não foi possível carregar as questões. Confira a internet e tente de novo.</p>
          <button type="button" className="primary-3d-btn" onClick={() => window.location.reload()}>
            Tentar de novo
          </button>
        </>
      ) : (
        <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Carregando...</p>
      )}
    </section>
  )
}
