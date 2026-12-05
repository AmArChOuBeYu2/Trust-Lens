import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { InvestigatePage } from './pages/Investigate'
import { LandingPage } from './pages/Landing'
import { ReportPage } from './pages/Report'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/investigate" element={<InvestigatePage />} />
        <Route path="/report/:id" element={<ReportPage />} />
      </Route>
    </Routes>
  )
}
