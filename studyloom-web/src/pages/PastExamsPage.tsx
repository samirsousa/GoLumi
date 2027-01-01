import { useCallback, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import PastReport from '../components/past/PastReport'
import PastSheet from '../components/past/PastSheet'
import { careerById } from '../data/careers'
import { pastExams, type PastExam } from '../data/pastExams'
import { useFeedback } from '../hooks/useFeedback'
import { useGameStore } from '../store/useGameStore'
import { localDay } from '../utils/day'
import { appliedIn, canStartPast, gradePast, type PastDraft, type PastResult } from '../utils/pastExam'

function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="screen-title-row">
      <div>
        <h1 className="screen-heading">{title}</h1>
        <p className="screen-sub">{sub}</p>
      </div>
    </div>
  )
}

// Provas oficiais do concurso: lista, cartão-resposta (?prova=) e correção
export default function PastExamsPage() {
  const [params] = useSearchParams()
  const exam = pastExams.find((e) => e.id === params.get('prova'))
  return exam ? <PastSession key={exam.id} exam={exam} /> : <PastList />
}

function PastList() {
  const navigate = useNavigate()
  const { careerId, isPro, pastResults, pastDrafts } = useGameStore()
  const career = careerById(careerId)
  const list = pastExams.filter((e) => e.careerId === career.id)
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section className="app-screen active" id="screen-past" aria-label="Provas oficiais">
      <Heading title="🏛️ Provas Oficiais" sub={`Resolva as provas que já caíram e corrija com o gabarito definitivo`} />
      <div className="diagnosis-card">
        <p className="exam-text">
          O caderno abre no site da banca. Aqui você marca as respostas, e o app calcula a nota pelas regras do edital
          daquela prova e mostra em quais matérias ficaram os pontos.
        </p>
        <p className="diagnosis-detail">A lei pode ter mudado desde a aplicação. O gabarito é o da época.</p>
      </div>
      {list.map((exam) => {
        const tries = pastResults.filter((r) => r.examId === exam.id)
        const last = tries.at(-1)
        const draft = pastDrafts[exam.id]
        const ready = canStartPast(exam.id, { isPro, pastResults, pastDrafts })
        const before = tries.at(-2)
        const score = last && gradePast(exam, last.answers)
        const diff = before && score ? score.score - gradePast(exam, before.answers).score : null
        return (
          <div key={exam.id} className="diagnosis-card">
            <h2 className="exam-card-title">{exam.role}</h2>
            <div className="exam-blocks">
              <span>{exam.board}</span>
              <span>Aplicada em {appliedIn(exam.day)}</span>
              <span>{exam.key.length} itens</span>
            </div>
            {score && (
              <p className="exam-text">
                Sua última nota: <strong>{score.score}</strong> de {score.total}.
                {diff !== null && diff !== 0 && ` ${diff > 0 ? '▲' : '▼'} ${Math.abs(diff)} em relação à anterior.`}
              </p>
            )}
            {ready ? (
              <button type="button" className="primary-3d-btn" onClick={() => navigate(`/provas?prova=${exam.id}`)}>
                {draft
                  ? `Continuar (${draft.answers.replaceAll('-', '').length} de ${exam.key.length} marcadas)`
                  : last
                    ? 'Fazer de novo'
                    : isPro
                      ? 'Fazer esta prova'
                      : 'Fazer a minha correção grátis'}
              </button>
            ) : (
              <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
                💎 Corrigir esta prova
              </button>
            )}
            {last && (
              <button
                type="button"
                className="report-link"
                aria-expanded={openId === exam.id}
                onClick={() => setOpenId(openId === exam.id ? null : exam.id)}
              >
                {openId === exam.id ? 'Fechar correção' : 'Ver correção'}
              </button>
            )}
            {last && openId === exam.id && <PastReport exam={exam} result={last} />}
          </div>
        )
      })}
      {!isPro && <p className="diagnosis-detail">A primeira correção é grátis. No Pro, são ilimitadas.</p>}
      <button type="button" className="report-link" onClick={() => navigate('/prova')}>
        Voltar para Rumo à Prova
      </button>
    </section>
  )
}

function PastSession({ exam }: { exam: PastExam }) {
  const navigate = useNavigate()
  const fx = useFeedback()
  const savePastDraft = useGameStore((s) => s.savePastDraft)
  // Fixado na abertura: depois de corrigir, a tela mostra o resultado
  const [allowed] = useState(() => canStartPast(exam.id, useGameStore.getState()))
  const [draft] = useState<PastDraft>(
    () => useGameStore.getState().pastDrafts[exam.id] ?? { answers: '-'.repeat(exam.key.length), seconds: 0 },
  )
  const [result, setResult] = useState<PastResult | null>(null)
  const save = useCallback(
    (next: PastDraft) => {
      // Cartão sem marcação nem tempo não ocupa a correção grátis
      const empty = next.seconds === 0 && !/[A-E]/.test(next.answers)
      savePastDraft(exam.id, empty ? null : next)
    },
    [exam, savePastDraft],
  )

  function deliver(final: PastDraft) {
    const done = { examId: exam.id, day: localDay(), ...final }
    const store = useGameStore.getState()
    store.addPastResult(done)
    store.savePastDraft(exam.id, null)
    if (/[A-E]/.test(final.answers)) store.completeBattery()
    setResult(done)
    // Sem confete para quem ficou abaixo do mínimo
    fx(gradePast(exam, final.answers).failures.length > 0 ? 'tap' : 'batteryComplete')
    window.scrollTo(0, 0)
  }

  return (
    <section className="app-screen active" id="screen-past" aria-label={`Prova oficial: ${exam.role}`}>
      <Heading title={exam.role} sub={`${exam.board} • ${appliedIn(exam.day)} • ${exam.key.length} itens`} />
      {result ? (
        <>
          <div className="diagnosis-card">
            <PastReport exam={exam} result={result} />
          </div>
          <button type="button" className="primary-3d-btn" onClick={() => navigate('/provas')}>
            Ver outras provas
          </button>
        </>
      ) : allowed ? (
        <PastSheet exam={exam} draft={draft} onSave={save} onDeliver={deliver} onExit={() => navigate('/provas')} />
      ) : (
        <div className="diagnosis-card">
          <p className="exam-text">Você já usou a correção grátis. No Pro, corrija quantas provas oficiais quiser.</p>
          <button type="button" className="primary-3d-btn gold" onClick={() => navigate('/pro')}>
            💎 Conhecer o Pro
          </button>
        </div>
      )}
    </section>
  )
}
