import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Chatbot from './pages/Chatbot'
import HealthTracker from './pages/HealthTracker'
import MentalHealth from './pages/MentalHealth'
import SymptomChecker from './pages/SymptomChecker'
import PredictiveAnalytics from './pages/PredictiveAnalytics'
import Settings from './pages/Settings'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <Navbar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 py-8"
      >
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/health-tracker" element={<HealthTracker />} />
          <Route path="/mental-health" element={<MentalHealth />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/predictive-analytics" element={<PredictiveAnalytics />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </motion.div>
    </div>
  )
}

export default App 