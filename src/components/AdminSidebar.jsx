import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Store,
  Users,
  CreditCard,
  BarChart2,
  Activity,
  Settings,
  ShieldCheck,
} from 'lucide-react'

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/stores', label: 'Stores', icon: Store },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/admin/reports', label: 'Reports', icon: BarChart2 },
  { to: '/admin/monitoring', label: 'Monitoring', icon: Activity },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

function AdminSidebar({ isOpen }) {
  return (
    <aside
      className={`bg-gray-900 text-white flex flex-col transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-0 overflow-hidden'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-700">
        <ShieldCheck className="text-indigo-400" size={28} />
        <div>
          <p className="font-bold text-white leading-tight">Super Admin</p>
          <p className="text-xs text-gray-400">WhatsApp Bot ERP</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-700">
        <p className="text-xs text-gray-500">v1.0.0 · Super Admin Panel</p>
      </div>
    </aside>
  )
}

export default AdminSidebar
