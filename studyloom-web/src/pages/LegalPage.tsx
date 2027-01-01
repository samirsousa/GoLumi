import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LEGAL_EMAIL, LEGAL_OWNER, LEGAL_UPDATED, privacy, terms } from '../data/legal'

// Fica fora do AppShell para abrir antes da escolha do concurso, sem a abertura por cima
export default function LegalPage({ kind }: { kind: 'terms' | 'privacy' }) {
  const doc = kind === 'terms' ? terms : privacy

  useEffect(() => {
    const previous = document.title
    document.title = `${doc.title} | GoLumi`
    window.scrollTo(0, 0)
    return () => {
      document.title = previous
    }
  }, [doc])

  return (
    <main className="legal-page">
      <section className="app-screen active" id={`screen-${kind}`}>
        <nav className="legal-nav" aria-label="Documentos">
          <Link to="/">← Ir para o app</Link>
          {kind === 'terms' ? (
            <Link to="/privacidade">Política de privacidade</Link>
          ) : (
            <Link to="/termos">Termos de uso</Link>
          )}
        </nav>
        <h1 className="screen-heading">{doc.title}</h1>
        <p className="screen-sub">Última atualização: {LEGAL_UPDATED}</p>
        <p className="legal-summary">
          <strong>Em resumo:</strong> {doc.summary}
        </p>
        {doc.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.text?.map((p) => (
              <p key={p}>{p.replace('{owner}', LEGAL_OWNER)}</p>
            ))}
            {s.items && (
              <ul>
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section>
          <h2>Contato</h2>
          <p>
            {LEGAL_OWNER}
            <br />
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
          </p>
        </section>
      </section>
    </main>
  )
}
