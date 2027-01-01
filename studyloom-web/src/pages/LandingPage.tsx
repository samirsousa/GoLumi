import { useState } from 'react'
import { Link } from 'react-router-dom'
import CutoffDemo from '../components/landing/CutoffDemo'
import LegalLinks from '../components/layout/LegalLinks'
import Brand from '../components/ui/Brand'
import Icon from '../components/ui/Icon'
import { areas, careersByArea, type AreaId, type CareerId } from '../data/careers'
import { landingFacts, questionCounts } from '../data/landing'
import { formatBrl, proPlans } from '../data/proPlans'
import { changeContest } from '../hooks/useContest'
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

// Lumi sem fundo, com o uniforme de cada área
const lumiByArea: Record<AreaId, string> = {
  policiais: 'lumi-auditor',
  tribunais: 'lumi-judge',
  fiscais: 'lumi-fiscal',
  administrativo: 'lumi-servidor',
}

// Telas do próprio app, em public/assets/apresentacao. Refazer quando o visual mudar.
const features = [
  {
    img: 'tela-hoje',
    alt: 'Tela da trilha com a próxima etapa e a meta do dia',
    title: 'Abra e já saiba o que estudar',
    text: 'A Lumi monta a trilha do seu edital em etapas de 6 questões. Cada uma cabe em uma pausa do dia, e a próxima está sempre à mão.',
  },
  {
    img: 'tela-questao',
    alt: 'Questão respondida, com o gabarito, o comentário e a dica para lembrar',
    title: 'Erre aqui, não na prova',
    text: 'Toda questão tem comentário, e as de lei trazem o artigo. O que você errar volta em 1, 3 e 7 dias, até fixar.',
  },
  {
    img: 'tela-relatorio',
    alt: 'Relatório do simulado com a nota de cada bloco e a marca da nota mínima',
    title: 'Saiba se a sua nota passaria',
    text: 'O simulado completo usa os blocos, os pesos e as notas mínimas do edital. No fim, você vê o que custou pontos e treina isso.',
  },
]

const pic = (name: string) => asset(`/assets/apresentacao/${name}.webp`)

function Phone({ img, alt, lazy = false }: { img: string; alt: string; lazy?: boolean }) {
  return (
    <div className="phone">
      <img src={pic(img)} alt={alt} width={640} height={1313} loading={lazy ? 'lazy' : undefined} />
    </div>
  )
}

// Página de apresentação: a primeira tela de quem chega, e também em /conhecer
export default function LandingPage() {
  const completed = useGameStore((s) => s.onboardingCompleted)
  const markSeen = useGameStore((s) => s.markLandingSeen)
  const openIntro = useIntroStore((s) => s.replay)
  const [careerId, setCareerId] = useState<CareerId>('prf-policial')
  const annual = proPlans.find((p) => p.id === 'annual')!
  const monthly = proPlans.find((p) => p.id === 'monthly')!

  // Sai da apresentação: abre a escolha do concurso ou, para quem já estuda, a Trilha
  function enter(id?: CareerId) {
    markSeen()
    if (!completed) openIntro(id)
    else if (id) changeContest(id)
  }

  const start = (className: string) => (
    <Link to="/" className={className} onClick={() => enter()}>
      {completed ? 'Abrir minha trilha' : 'Começar grátis'}
    </Link>
  )

  return (
    <div className="landing app-screen active">
      <header className="land-bar">
        <Brand />
        <nav aria-label="Nesta página">
          <a href="#concursos">Concursos</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#planos">Planos</a>
        </nav>
        {start('land-btn small')}
      </header>

      <section className="land-hero">
        <div className="land-pitch">
          <h1>Estude com a regra da sua prova.</h1>
          <p>
            Questões comentadas, simulados com a nota mínima do edital e um plano claro do que fazer hoje. Para 9 concursos.
          </p>
          {start('land-btn')}
          <p className="land-small">Grátis e sem cadastro, no celular ou no computador.</p>
        </div>
        <div className="land-stage">
          <Phone img="tela-trilha" alt="Trilha do GoLumi em forma de cartão-resposta, com uma bolinha por etapa" />
          <img className="land-lumi" src={pic('lumi-hero')} alt="Lumi, a raposa mentora do GoLumi" width={704} height={900} />
        </div>
      </section>

      <main className="land-main">
        <section id="concursos" aria-labelledby="land-contests">
          <h2 id="land-contests">Qual é a sua prova?</h2>
          <div className="land-areas">
            {areas.map((area) => (
              <article key={area.id} className={`area-${area.id}`}>
                <div className="area-lumi">
                  <img src={pic(lumiByArea[area.id])} alt="" loading="lazy" />
                </div>
                <div>
                  <h3>{area.title}</h3>
                  <ul>
                    {careersByArea(area.id).map((c) => (
                      <li key={c.id}>
                        <Link to="/" onClick={() => enter(c.id)}>
                          <span>
                            <strong>{c.title}</strong>
                            <small>{c.status}</small>
                            <small>{questionCounts[c.id].toLocaleString('pt-BR')} questões</small>
                          </span>
                          <Icon name="chevron" size={18} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="land-features" aria-label="Como funciona">
          {features.map((f) => (
            <article key={f.img}>
              <div>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </div>
              <div className="feature-stage">
                <Phone img={f.img} alt={f.alt} lazy />
              </div>
            </article>
          ))}
        </section>

        <section className="land-demo" aria-labelledby="land-demo">
          <div>
            <h2 id="land-demo">Dá para acertar 95 de 120 e ser eliminado</h2>
            <p>
              Na PRF de 2021, cada erro anulava um acerto, e cada bloco tinha nota mínima. Mude os acertos e veja
              o que aconteceria no seu concurso.
            </p>
          </div>
          <CutoffDemo careerId={careerId} onCareer={setCareerId} />
        </section>

        <section id="planos" className="land-plans" aria-labelledby="land-plans">
          <h2 id="land-plans">Estudar é grátis. O Pro é para subir a nota.</h2>
          <div>
            <article>
              <h3>Grátis</h3>
              <p className="land-price">R$ 0</p>
              <ul>
                {[
                  'Questões por matéria sem limite',
                  'Caderno de erros com revisão na data certa',
                  'Treino de cálculo com números novos',
                  '1 simulado completo e 1 correção de prova oficial',
                ].map((t) => (
                  <li key={t}>
                    <Icon name="check" size={18} /> {t}
                  </li>
                ))}
              </ul>
              {start('land-btn outline')}
            </article>
            <article className="pro">
              <h3>Pro</h3>
              <p className="land-price">
                {formatBrl(annual.monthlyPrice)} <small>por mês no plano anual, ou {formatBrl(monthly.monthlyPrice)} no mensal</small>
              </p>
              <ul>
                {[
                  'Simulados completos sem limite, com a evolução da nota',
                  `Correção das ${landingFacts.pastExams} provas oficiais do app`,
                  'Desempenho por assunto e treino dos pontos fracos',
                  'Resumo de véspera da trilha inteira',
                ].map((t) => (
                  <li key={t}>
                    <Icon name="check" size={18} /> {t}
                  </li>
                ))}
              </ul>
              <p className="land-note">Preço previsto. Hoje o Pro está em teste e não é cobrado.</p>
            </article>
          </div>
        </section>

        <section className="land-faq" aria-labelledby="land-faq">
          <h2 id="land-faq">Perguntas comuns</h2>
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

      <section className="land-end">
        <div>
          <h2>A primeira etapa tem só 6 questões.</h2>
          {start('land-btn')}
        </div>
        <img src={pic('lumi-coach')} alt="" loading="lazy" />
      </section>
      <footer className="land-footer">
        <Brand />
        <LegalLinks />
      </footer>
    </div>
  )
}
