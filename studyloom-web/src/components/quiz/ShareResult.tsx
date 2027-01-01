import { useState } from 'react'
import Icon from '../ui/Icon'

// Compartilha pelo menu do aparelho ou, sem ele, copia o texto
export default function ShareResult({ text, label = 'Compartilhar resultado' }: { text: string; label?: string }) {
  const [message, setMessage] = useState('')
  const url = window.location.origin + import.meta.env.BASE_URL

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ text, url })
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setMessage('Copiado. Agora é só colar na conversa.')
      }
    } catch (error) {
      // Fechar o menu de compartilhar não é erro
      if (!(error instanceof DOMException && error.name === 'AbortError')) setMessage('Não foi possível compartilhar.')
    }
  }

  return (
    <>
      <button type="button" className="quiet-btn" onClick={share}>
        <Icon name="share" size={18} /> {label}
      </button>
      <span role="status">{message}</span>
    </>
  )
}
