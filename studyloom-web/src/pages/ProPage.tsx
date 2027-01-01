import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProForYou from '../components/pro/ProForYou'
import ScoreBar from '../components/ui/ScoreBar'
import { careerById } from '../data/careers'
import { annualSavings, formatBrl, proDiffs, proPlans, proUpcoming, type ProPlanId } from '../data/proPlans'
import { useFeedback } from '../hooks/useFeedback'
import { useProSubscription } from '../hooks/useProSubscription'
import { useGameStore } from '../store/useGameStore'
import { demoHits, demoScore } from '../utils/demo'

export default function ProPage() {
  const navigate = useNavigate()
  const { isPro, proPlan, subscribe, cancel } = useProSubscription()
  const [selectedPlan, setSelectedPlan] = useState<ProPlanId>('annual')
  const fx = useFeedback()
  const career = careerById(useGameStore((s) => s.careerId))
  const sample = demoScore(career, demoHits(career))

  function selectPlan(id: ProPlanId) {
    if (id === selectedPlan) return
    fx('tap')
    setSelectedPlan(id)
  }
  const selected = proPlans.find((p) => p.id === selectedPlan)!
  const activePlan = proPlans.find((p) => p.id === proPlan)

  const checkout = isPro ? (
    <div className="pro-checkout">
      <h2>Seu Pro está ativo</h2>
      {activePlan && <p>{activePlan.label}</p>}
      <button type="button" className="primary-3d-btn" onClick={() => navigate('/prova')}>
        Ir para Rumo à prova
      </button>
      <button type="button" className="pro-cancel-link" onClick={cancel}>
        Cancelar assinatura (simulação)
      </button>
    </div>
  ) : (
    <div className="pro-checkout">
      <div role="radiogroup" aria-label="Plano">
        {proPlans.map((plan) => (
          <label key={plan.id} className={`plan${plan.id === selectedPlan ? ' selected' : ''}`}>
            <input
              type="radio"
              name="plano"
              checked={plan.id === selectedPlan}
              onChange={() => selectPlan(plan.id)}
            />
            <span>
              <strong>{plan.label}</strong>
              <small>
                {plan.billingNote}
                {plan.id === 'annual' && `. Você economiza R$ ${annualSavings().toLocaleString('pt-BR')} no ano.`}
              </small>
            </span>
            <span className="plan-price">
              {formatBrl(plan.monthlyPrice)}
              <small>por mês</small>
            </span>
          </label>
        ))}
      </div>
      {/* TODO backend: aqui entram o checkout com Pix e cartão */}
      <button
        type="button"
        className="primary-3d-btn gold"
        id="btn-activate-pro"
        onClick={() => subscribe(selectedPlan)}
      >
        {selected.ctaLabel}
      </button>
      <p className="pro-simulation-note">Simulação: nenhuma cobrança é feita.</p>
    </div>
  )

  return (
    <section className="app-screen active" id="screen-pro" aria-label="GoLumi Pro">
      <div className="pro-hero">
        <div>
          <p className="pro-name">GoLumi Pro</p>
          <h1>Saiba onde você perde ponto e treine isso até a prova.</h1>
          <p>
            Simulados completos sem limite, com a regra do seu edital. Depois de cada um, o treino certo para subir a nota.
          </p>
        </div>
        {checkout}
      </div>

      <section className="panel">
        <h2>O relatório de cada simulado</h2>
        <p>
          Exemplo de {career.label}, com {sample.hits} acertos em {sample.items}:{' '}
          {sample.reasons.length > 0 ? 'mesmo assim, seria eliminado.' : 'acima das notas mínimas.'} A marca é a nota mínima
          do edital.
        </p>
        {sample.blocks.map((b) => (
          <ScoreBar key={b.label} label={b.label} value={b.value} total={b.total} min={b.min} />
        ))}
        <ScoreBar label="Conjunto da prova" value={sample.score} total={sample.total} min={sample.minTotal} />
      </section>

      {!isPro && <ProForYou />}

      <section className="panel">
        <h2>Grátis e Pro, lado a lado</h2>
        <table className="compare">
          <thead>
            <tr>
              <th scope="col">Recurso</th>
              <th scope="col">Grátis</th>
              <th scope="col">Pro</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Questões por matéria</th>
              <td>Sem limite</td>
              <td>Sem limite</td>
            </tr>
            <tr>
              <th scope="row">Caderno de erros e treino de cálculo</th>
              <td>Sem limite</td>
              <td>Sem limite</td>
            </tr>
            {proDiffs.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>{d.free}</td>
                <td>{d.pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="diagnosis-detail">
          Planejado, ainda fora da assinatura: {new Intl.ListFormat('pt-BR').format(proUpcoming)}.
        </p>
      </section>
    </section>
  )
}
