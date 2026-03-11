import { Routes, Route } from 'react-router-dom'
import ResponsiveLayout from './components/layout/ResponsiveLayout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <ResponsiveLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </ResponsiveLayout>
  )
}

export default App
