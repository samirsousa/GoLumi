import { useNavigate } from 'react-router-dom'
import { careerById, careerModels, careerQuestions } from '../../data/careers'
import { pastExams } from '../../data/pastExams'
import { useGameStore } from '../../store/useGameStore'
import { diagnoseTopics } from '../../utils/diagnosis'
import { appliedIn } from '../../utils/pastExam'

// Respostas mínimas para dizer que uma matéria é a mais fraca do aluno
const MIN_ANSWERS = 6

// O que o Pro entrega no concurso do aluno, com os números dele
export default function ProForYou() {
  const navigate = useNavigate()
  const { careerId, questionStats, pastResults } = useGameStore()
  const career = careerById(careerId)
  const exams = pastExams.filter((e) => e.careerId === career.id)
  const items = exams.reduce((sum, e) => sum + e.key.length, 0)
  const weakest = diagnoseTopics(career, questionStats)
    .filter((t) => t.seen >= MIN_ANSWERS && t.percent !== null && t.percent < 100)
    .sort((a, b) => a.percent! - b.percent!)[0]
  const calc = careerModels(career).length > 0

  return (
    <>
      <div className="section-block-title">
        <span>🎯 Para o seu concurso: {career.label}</span>
      </div>
      <div className="diagnosis-card">
        {weakest && (
          <p className="exam-text">
            Hoje, sua matéria com menos acertos é <strong>{weakest.topic.subject}</strong>, com {weakest.percent}%. O Pro
            mostra em quais assuntos dela você erra e monta o treino.
          </p>
        )}
        {exams.length > 0 && (
          <p className="exam-text">
            {exams.length === 1 ? '1 prova oficial' : `${exams.length} provas oficiais`} para resolver e corrigir pelo
            gabarito definitivo ({items} itens), com os pontos perdidos por matéria:{' '}
            {new Intl.ListFormat('pt-BR').format(exams.map((e) => `${e.role} (${appliedIn(e.day).slice(-4)})`))}.
          </p>
        )}
        <p className="exam-text">
          Simulados completos sorteados de {careerQuestions(career).length.toLocaleString('pt-BR')} questões no formato da
          sua prova{calc && ', e as contas mudam de números a cada vez'}. As que você ainda não viu entram primeiro.
        </p>
        {exams.length > 0 && pastResults.length === 0 && (
          <button type="button" className="report-link" onClick={() => navigate('/provas')}>
            Testar antes: corrigir 1 prova oficial grátis
          </button>
        )}
      </div>
    </>
  )
}
