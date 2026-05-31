import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import CalculatorPage from './pages/CalculatorPage'
import ResultsPage from './pages/ResultsPage'
import { CalculatorProvider } from './context/CalculatorContext'

export default function App() {
  return (
    <BrowserRouter>
      <CalculatorProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </CalculatorProvider>
    </BrowserRouter>
  )
}
