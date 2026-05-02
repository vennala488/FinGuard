import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import FraudAnalyzer from './pages/FraudAnalyzer'
import Transactions from './pages/Transactions'
import Analytics from './pages/Analytics'
import Alerts from './pages/Alerts'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <main style={{
          marginLeft: '260px',
          flex: 1,
          minHeight: '100vh',
          background: 'transparent',
        }}>
          <Routes>
            <Route path="/"             element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/predict"      element={<FraudAnalyzer />} />
            <Route path="/analytics"    element={<Analytics />} />
            <Route path="/alerts"       element={<Alerts />} />
            <Route path="/settings"     element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
