import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import LandingPage from './pages/LandingPage'
import TrailPage from './pages/TrailPage'

// A Trilha e a apresentação são as telas iniciais e vão no pacote principal. As demais carregam quando abertas.
const PracticePage = lazy(() => import('./pages/PracticePage'))
const LeaguesPage = lazy(() => import('./pages/LeaguesPage'))
const SocialPage = lazy(() => import('./pages/SocialPage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const ProPage = lazy(() => import('./pages/ProPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const ExamPage = lazy(() => import('./pages/ExamPage'))
const PastExamsPage = lazy(() => import('./pages/PastExamsPage'))
const SummaryPage = lazy(() => import('./pages/SummaryPage'))
const QuizPage = lazy(() => import('./pages/QuizPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="conhecer" element={<LandingPage />} />
        <Route path="termos" element={<LegalPage kind="terms" />} />
        <Route path="privacidade" element={<LegalPage kind="privacy" />} />
        <Route element={<AppShell />}>
          <Route index element={<TrailPage />} />
          <Route path="erros" element={<PracticePage />} />
          <Route path="ligas" element={<LeaguesPage />} />
          <Route path="comunidade" element={<SocialPage />} />
          <Route path="loja" element={<ShopPage />} />
          <Route path="pro" element={<ProPage />} />
          <Route path="perfil" element={<ProfilePage />} />
          <Route path="prova" element={<ExamPage />} />
          <Route path="provas" element={<PastExamsPage />} />
          <Route path="resumo" element={<SummaryPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}