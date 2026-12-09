import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GatePage from './pages/GatePage'
const WorkPage = lazy(() => import('./pages/WorkPage'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const WhoPage = lazy(() => import('./pages/WhoPage'))
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage'))
const HirePage = lazy(() => import('./pages/HirePage'))
const RecruiterPage = lazy(() => import('./pages/RecruiterPage'))
import NotFound from './pages/NotFound'
import { ToastProvider } from './hooks/ToastProvider'

const TITLES = {
  '/': 'Syed Zeeshan — UI/UX Design Team Lead & Product Designer',
  '/work': 'Work — Syed Zeeshan',
  '/who': 'Who’s visiting? — Syed Zeeshan',
  '/about': 'About — Syed Zeeshan',
  '/playground': 'Playground — Syed Zeeshan',
  '/hire': 'Hire — Syed Zeeshan',
  '/recruiter': 'Recruiter view — Syed Zeeshan',
}

// Pages that bring their own header/footer.
const CHROMELESS = ['/', '/who', '/recruiter']

function useRouteEffects(pathname) {
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Case study — Syed Zeeshan'
  }, [pathname])
}

export default function App() {
  const location = useLocation()
  useRouteEffects(location.pathname)
  const isGate = CHROMELESS.includes(location.pathname.replace(/\/+$/, '') || '/')

  return (
    <ToastProvider>
      {!isGate && <Navbar />}
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <div key={location.pathname}>
          <Suspense fallback={<div className="min-h-[100svh]" />}>
          <Routes location={location}>
            <Route path="/" element={<GatePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="/who" element={<GatePage />} />
            <Route path="/about" element={<WhoPage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/hire" element={<HirePage />} />
            <Route path="/recruiter" element={<RecruiterPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          {!isGate && <Footer />}
        </div>
      </AnimatePresence>
    </ToastProvider>
  )
}
