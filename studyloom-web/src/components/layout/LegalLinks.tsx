import { Link } from 'react-router-dom'

// newTab: na abertura, para não perder as escolhas já feitas
export default function LegalLinks({ newTab = false }: { newTab?: boolean }) {
  const target = newTab ? '_blank' : undefined
  return (
    <div className="legal-links">
      <Link to="/termos" target={target}>
        Termos de uso
      </Link>
      <Link to="/privacidade" target={target}>
        Privacidade
      </Link>
    </div>
  )
}
