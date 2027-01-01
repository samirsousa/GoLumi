import AnswerSheet from '../components/trail/AnswerSheet'
import NextUp from '../components/trail/NextUp'
import TodayCard from '../components/trail/TodayCard'
import { careerById, OUTLOOK_DATE } from '../data/careers'
import { useGameStore } from '../store/useGameStore'
import { daysBetween, localDay } from '../utils/day'
import { nextTopic, trailProgress } from '../utils/progress'

export default function TrailPage() {
  const career = careerById(useGameStore((s) => s.careerId))
  const questionStats = useGameStore((s) => s.questionStats)
  const progress = trailProgress(career, questionStats)
  const days = career.examDate ? daysBetween(localDay(), career.examDate) : -1
  const unseen = progress.reduce((n, p) => n + p.total - p.seen, 0)
  const perDay = days > 0 ? Math.ceil(unseen / days) : 0

  return (
    <section className="app-screen active" id="screen-trail" aria-label="Trilha do edital">
      <header className="trail-head">
        <div>
          <h1>{career.title}</h1>
          <p>{career.status}</p>
        </div>
        {days >= 0 && (
          <p className="countdown">
            {days === 0 ? (
              'A prova é hoje. Boa prova!'
            ) : (
              <>
                <strong>{days}</strong> {days === 1 ? 'dia' : 'dias'} até a prova
              </>
            )}
          </p>
        )}
      </header>

      <div className="trail-grid">
        <NextUp career={career} progress={progress} />
        <aside className="trail-aside">
          <TodayCard />
          <details className="outlook-note">
            <summary>Situação do concurso</summary>
            <p>{career.outlook}</p>
            <p>
              <strong>A trilha ainda não cobre:</strong> {career.missing}.
            </p>
            {unseen > 0 && perDay > 0 && (
              <p>
                Para ver todas as questões até a prova, faça {perDay} {perDay === 1 ? 'nova' : 'novas'} por dia.
              </p>
            )}
            <p>Consulta em {OUTLOOK_DATE}. Confirme sempre no site oficial da banca.</p>
          </details>
        </aside>
        <AnswerSheet progress={progress} current={nextTopic(progress)} />
      </div>
    </section>
  )
}
