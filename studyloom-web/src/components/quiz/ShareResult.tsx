import { useState } from 'react'

// Compartilha pelo menu do aparelho ou, sem ele, copia o texto
export default function ShareResult({ text }: { text: string }) {
  const [message, setMessage] = useState('')
  const url = window.location.origin + import.meta.env.BASE_URL

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ text, url })
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setMessage('Resultado copiado.')
      }
    } catch (error) {
      // Fechar o menu de compartilhar não é erro
      if (!(error instanceof DOMException && error.name === 'AbortError')) setMessage('Não foi possível compartilhar.')
    }
  }

  return (
    <>
      <button type="button" className="report-link" onClick={share}>
        📤 Compartilhar resultado
      </button>
      <span role="status">{message}</span>
    </>
  )
}
