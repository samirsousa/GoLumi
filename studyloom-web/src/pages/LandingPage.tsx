import { useState } from 'react'
import { Link } from 'react-router-dom'
import CutoffDemo from '../components/landing/CutoffDemo'
import TryQuestion from '../components/landing/TryQuestion'
import LegalLinks from '../components/layout/LegalLinks'
import Brand from '../components/ui/Brand'
import { areas, careersByArea, type CareerId } from '../data/careers'
import { landingFacts, questionCounts } from '../data/landing'
import { formatBrl, proPlans } from '../data/proPlans'
import { useGameStore } from '../store/useGameStore'
import { useIntroStore } from '../store/useIntroStore'
import { asset } from '../utils/asset'

const faq = [
  {
    q: 'De onde vêm as questões?',
    a: 'São originais, escritas com apoio de inteligência artificial a partir de editais publicados e do texto oficial das leis. Elas não passaram pela revisão de um professor. Se você encontrar um erro, dá para avisar na própria questão.',
  },
  {
    q: 'Tem prova que já caiu?',
    a: 'Tem correção de provas oficiais. O caderno abre no site da banca, você marca as respostas no GoLumi e recebe a nota pelo gabarito definitivo e pela regra do edital daquela prova.',
  },
  {
    q: 'O GoLumi garante a minha aprovação?',
    a: 'Não. Ele mostra se você passaria das notas mínimas e onde estão os pontos que faltam. A classificação depende da nota dos outros candidatos.',
  },
  {
    q: 'Preciso criar conta?',
    a: 'Não. O progresso fica salvo no seu aparelho, e você pode guardar uma cópia em arquivo.',
  },
  {
    q: 'O Pro já é cobrado?',
    a: 'Ainda não. O app está em teste, e ativar o Pro é uma simulação sem cobrança. Os preços desta página são os previstos.',
  },
]

// Página de apresentação: a primeira tela de quem chega, e também em /conhecer
export default function LandingPage() {
  const completed = useGameStore((s) => s.onboardingCompleted)
  const openIntro = useIntroStore((s) => s.replay)
  const [careerId, setCareerId] = useState<CareerId>('prf-policial')
  const annual = proPlans.find((p) => p.id === 'annual')!
  const monthly = proPlans.find((p) => p.id === 'monthly')!

  const start = (className: string) =>
    completed ? (
      <Link to="/" className={className}>
        Abrir minha trilha
      </Link>
    ) : (
      <Link to="/" className={className} onClick={openIntro}>
        Começar grátis
      </Link>
    )

  return (
    <div className="landing app-screen active">
      <div className="land-hero">
        <header className="land-bar">
          <Brand />
          {start('land-btn small')}
        </header>
        <div className="land-hero-grid">
          <div className="land-pitch">
            <h1>Dá para acertar 95 de 120 e ser eliminado.</h1>
            <p>
              Na PRF de 2021, cada erro anulava um acerto e cada bloco tinha nota mínima. O GoLumi treina você com a regra
              do seu edital e mostra onde estão os pontos que faltam.
            </p>
            {start('land-btn')}
            <p className="land-small">Sem cadastro e sem cobrança. Funciona no celular e no computador.</p>
          </div>
          <CutoffDemo careerId={careerId} onCareer={setCareerId} />
        </div>
      </div>

      <main className="land-main">
        <section className="land-steps" aria-labelledby="land-how">
          <h2 id="land-how">Como você estuda aqui</h2>
          <ol>
            <li>
              <h3>Descubra a sua nota</h3>
              <p>
                Faça o simulado completo do seu concurso, com os blocos, os pesos e as notas mínimas do edital. O
                primeiro é grátis.
              </p>
            </li>
            <li>
              <h3>Veja o que custou pontos</h3>
              <p>
                O relatório mostra a nota de cada bloco, quanto os erros tiraram e em quais matérias há mais a ganhar.
              </p>
            </li>
            <li>
              <h3>Treine isso todo dia</h3>
              <p>
                A trilha separa cada matéria em etapas de 6 questões. O que você errar volta em 1, 3 e 7 dias.
              </p>
            </li>
          </ol>
        </section>

        <section className="land-try" aria-labelledby="land-try">
          <div>
            <h2 id="land-try">Responda uma agora</h2>
            <p>
              São {landingFacts.questions.toLocaleString('pt-BR')} questões no formato de cada banca, todas com comentário e
              base legal quando há lei. Questões por matéria não têm limite no plano grátis.
            </p>
            <img src={asset('/assets/lumi-coach.webp')} alt="Lumi, a raposa mentora do GoLumi" loading="lazy" />
          </div>
          <TryQuestion />
        </section>

        <section aria-labelledby="land-contests">
          <h2 id="land-contests">Nove concursos, cada um com a sua regra</h2>
          <div className="land-areas">
            {areas.map((area) => (
              <div key={area.id}>
                <img src={area.outfitImg} alt="" loading="lazy" />
                <div>
                  <h3>{area.title}</h3>
                  <ul>
                    {careersByArea(area.id).map((c) => (
                      <li key={c.id}>
                        <strong>{c.title}</strong>
                        <span>{c.status}</span>
                        <span>{questionCounts[c.id].toLocaleString('pt-BR')} questões na trilha</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="land-plans" aria-labelledby="land-plans">
          <h2 id="land-plans">Estudar é grátis. O Pro mede e corrige o rumo.</h2>
          <div>
            <div>
              <h3>Grátis</h3>
              <ul>
                <li>Todas as questões por matéria</li>
                <li>Caderno de erros com revisão na data certa</li>
                <li>Treino de cálculo com números novos</li>
                <li>1 simulado completo e 1 correção de prova oficial</li>
              </ul>
            </div>
            <div>
              <h3>Pro</h3>
              <ul>
                <li>Simulados completos sem limite, com a evolução da nota</li>
                <li>Correção das {landingFacts.pastExams} provas oficiais do app</li>
                <li>Diagnóstico por assunto e treino dos pontos fracos</li>
                <li>Resumo de véspera da trilha inteira</li>
              </ul>
              <p>
                Previsto: {formatBrl(annual.monthlyPrice)} por mês no plano anual ou {formatBrl(monthly.monthlyPrice)} no
                mensal. Hoje o Pro está em teste e não é cobrado.
              </p>
            </div>
          </div>
        </section>

        <section className="land-faq" aria-labelledby="land-faq">
          <h2 id="land-faq">Perguntas de quem está chegando</h2>
          <div>
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="land-end">
        <h2>Escolha o concurso e faça a primeira etapa.</h2>
        {start('land-btn')}
        <LegalLinks />
      </footer>
    </div>
  )
}
