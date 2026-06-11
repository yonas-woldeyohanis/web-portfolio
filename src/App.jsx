import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import BotStudio from './pages/BotStudio'
import AnalyticsEngine from './pages/AnalyticsEngine'
import FullStackServices from './pages/FullStackServices'
import Contact from './pages/Contact'
import Skills from './pages/Skills'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/bot-studio" element={<BotStudio />} />
        <Route path="/analytics" element={<AnalyticsEngine />} />
        <Route path="/services" element={<FullStackServices />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-space relative overflow-x-hidden">
        {/* Backgrounds are now handled per-page */}

        <Navbar />

        <main className="relative z-10">
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
