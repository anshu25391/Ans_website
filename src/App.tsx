// FILE: src/App.tsx
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Societies = lazy(() => import('./pages/Societies'))
const Events = lazy(() => import('./pages/Events'))
const AI = lazy(() => import('./pages/AI'))

function App() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/societies" element={<Societies />} />
          <Route path="/events" element={<Events />} />
          <Route path="/ai" element={<AI />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-neon-cyan/30 border-t-neon-cyan" />
    </div>
  )
}

export default App
