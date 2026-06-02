import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import AdminSidebar from './components/AdminSidebar'
import AdminNavigation from './components/AdminNavigation'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Stores from './pages/Stores'
import Users from './pages/Users'
import Transactions from './pages/Transactions'
import Reports from './pages/Reports'
import Monitoring from './pages/Monitoring'
import Settings from './pages/Settings'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('superAdminToken'))
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const handleLogin = (token) => {
    localStorage.setItem('superAdminToken', token)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('superAdminToken')
    setIsAuthenticated(false)
  }

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ToastContainer position="top-right" autoClose={3000} />
      {!isAuthenticated ? (
        <Routes>
          <Route path="*" element={<Login onLogin={handleLogin} />} />
        </Routes>
      ) : (
        <div className="admin-container">
          <AdminSidebar isOpen={isSidebarOpen} />
          <div className="flex flex-col flex-1 min-w-0">
            <AdminNavigation
              onLogout={handleLogout}
              onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />
            <div className="admin-main">
              <Routes>
                <Route path="/" element={<Navigate to="/admin/dashboard" />} />
                <Route path="/admin/dashboard" element={<Dashboard />} />
                <Route path="/admin/stores" element={<Stores />} />
                <Route path="/admin/users" element={<Users />} />
                <Route path="/admin/transactions" element={<Transactions />} />
                <Route path="/admin/reports" element={<Reports />} />
                <Route path="/admin/monitoring" element={<Monitoring />} />
                <Route path="/admin/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" />} />
              </Routes>
            </div>
          </div>
        </div>
      )}
    </Router>
  )
}

export default App
