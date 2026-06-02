import React, { useState } from 'react'
import { BarChart2, TrendingUp, Download, Calendar } from 'lucide-react'

const monthlyData = [
  { month: 'Nov', revenue: 18200, stores: 32 },
  { month: 'Dec', revenue: 21500, stores: 35 },
  { month: 'Jan', revenue: 19800, stores: 36 },
  { month: 'Feb', revenue: 23100, stores: 38 },
  { month: 'Mar', revenue: 22400, stores: 40 },
  { month: 'Apr', revenue: 26800, stores: 41 },
  { month: 'May', revenue: 24300, stores: 42 },
]

const topStores = [
  { name: 'TechMart Solutions', revenue: 45200, growth: '+12%' },
  { name: 'ElectroPro', revenue: 32100, growth: '+8%' },
  { name: 'Fashion Hub', revenue: 18700, growth: '+22%' },
  { name: 'LocalGrocer', revenue: 8300, growth: '-5%' },
  { name: 'BookWorld', revenue: 5600, growth: '+3%' },
]

function BarChartSimple({ data }) {
  const max = Math.max(...data.map((d) => d.revenue))
  return (
    <div className="flex items-end gap-3 h-48 mt-4">
      {data.map((d) => (
        <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-xs text-gray-500">₹{(d.revenue / 1000).toFixed(0)}k</span>
          <div
            className="w-full bg-indigo-500 rounded-t-md transition-all"
            style={{ height: `${(d.revenue / max) * 160}px` }}
          />
          <span className="text-xs text-gray-500">{d.month}</span>
        </div>
      ))}
    </div>
  )
}

function Reports() {
  const [period, setPeriod] = useState('7months')

  const totalRevenue = monthlyData.reduce((s, d) => s + d.revenue, 0)
  const avgRevenue = Math.round(totalRevenue / monthlyData.length)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-500 text-sm mt-1">System-wide performance metrics</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Download size={16} />
          Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <p className="text-sm text-gray-500">Total Revenue (7mo)</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">₹{totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
            <TrendingUp size={12} /> +15% vs last period
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Monthly Average</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">₹{avgRevenue.toLocaleString()}</p>
          <p className="text-xs text-gray-400 mt-1">Per month</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-gray-500">Store Growth</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">+10</p>
          <p className="text-xs text-green-600 mt-1">New stores in 7 months</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <BarChart2 size={18} className="text-indigo-600" />
            Monthly Revenue
          </h2>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Calendar size={12} /> Last 7 months
          </span>
        </div>
        <BarChartSimple data={monthlyData} />
      </div>

      {/* Top Stores */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Stores by Revenue</h2>
        <div className="space-y-3">
          {topStores.map((store, i) => {
            const max = topStores[0].revenue
            const pct = Math.round((store.revenue / max) * 100)
            return (
              <div key={store.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">
                    <span className="text-gray-400 mr-2">#{i + 1}</span>
                    {store.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium ${store.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {store.growth}
                    </span>
                    <span className="font-semibold text-gray-900">₹{store.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div
                    className="h-2 bg-indigo-500 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Reports
