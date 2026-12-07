import './App.css'
import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Sidebar from './components/layouts/Sidebar'
import Topbar from './components/layouts/TopBar'
import OverviewPage from './pages/OverviewPage'
import CardsPage from './pages/CardPage'
import DoorsPage from './pages/DoorsPage'
import PeoplePage from './pages/PeoplePage'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-page text-ink lg:flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0 flex-1">
        <Topbar onMenu={() => setSidebarOpen(true)} />
        <main className="space-y-6 p-4 sm:p-8">
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/cards" element={<CardsPage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/doors" element={<DoorsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
