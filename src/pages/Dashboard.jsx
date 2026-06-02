import React, { useState, useEffect } from 'react'
import { Store, Users, DollarSign, Activity, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react'

const mockStats = {
  totalStores: 42,
  activeStores: 38,
  totalUsers: 284,
  totalRevenue: 128450,
  monthlyRevenue: 24300,
  systemUptime: '99.8%',
  apiCallsToday: 15823,
  pendingIssues: 3,
}

const mockActivity = [
  { id: 1, event: 'New store registered', store: 'TechMart Solutions', time: '2 mins ago', type: 'success' },
  { id: 2, event: 'Bot enabled', store: 'Fashion Hub', time: '15 mins ago', type: 'success' },
  { id: 3, event: 'Subscription expired', store: 'LocalGrocer', time: '1 hr ago', type: 'warning' },
  { id: 4, event: 'Payment received', store: 'ElectroPro', time: '2 hrs ago', type: 'success' },
  { id: 5, event: 'API error spike', store: 'System', time: '3 hrs ago', type: 'error' },
]

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={22} className="text-white" />
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const [stats] = useState(mockStats)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of all stores and system health</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Store}
          label="Total Stores"
          value={stats.totalStores}
          sub={`${stats.activeStores} active`}
          color="bg-indigo-500"
        />
        <StatCard
          icon={Users}
          label="Total Users"
          value={stats.totalUsers}
          sub="Across all stores"
          color="bg-blue-500"
        />
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString()}`}
          sub={`₹${stats.monthlyRevenue.toLocaleString()} this month`}
          color="bg-green-500"
        />
        <StatCard
          icon={Activity}
          label="System Uptime"
          value={stats.systemUptime}
          sub={`${stats.apiCallsToday.toLocaleString()} API calls today`}
          color="bg-purple-500"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card flex items-center gap-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Stores</p>
            <p className="text-xl font-bold text-gray-900">{stats.activeStores}</p>
          </div>
        </div>
        <div className="stat-card flex items-center gap-4">
          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
            <Clock size={20} className="text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Inactive Stores</p>
            <p className="text-xl font-bold text-gray-900">{stats.totalStores - stats.activeStores}</p>
          </div>
        </div>
        <div className="stat-card flex items-center gap-4">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle size={20} className="text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending Issues</p>
            <p className="text-xl font-bold text-gray-900">{stats.pendingIssues}</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <TrendingUp size={18} className="text-gray-400" />
        </div>
        <div className="space-y-3">
          {mockActivity.map((item) => (
            <div key={item.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
              <div
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  item.type === 'success'
                    ? 'bg-green-500'
                    : item.type === 'warning'
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 font-medium">{item.event}</p>
                <p className="text-xs text-gray-400">{item.store}</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
