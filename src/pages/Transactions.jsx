import React, { useState } from 'react'
import { Search, Download, CreditCard, TrendingUp } from 'lucide-react'

const mockTransactions = [
  { id: 'TXN001', store: 'TechMart Solutions', amount: 4999, type: 'Subscription', status: 'completed', date: '2024-05-21', method: 'UPI' },
  { id: 'TXN002', store: 'Fashion Hub', amount: 1999, type: 'Subscription', status: 'completed', date: '2024-05-20', method: 'Card' },
  { id: 'TXN003', store: 'ElectroPro', amount: 4999, type: 'Subscription', status: 'completed', date: '2024-05-19', method: 'Net Banking' },
  { id: 'TXN004', store: 'LocalGrocer', amount: 1999, type: 'Renewal', status: 'failed', date: '2024-05-18', method: 'UPI' },
  { id: 'TXN005', store: 'BookWorld', amount: 1999, type: 'Subscription', status: 'pending', date: '2024-05-18', method: 'Card' },
  { id: 'TXN006', store: 'TechMart Solutions', amount: 4999, type: 'Renewal', status: 'completed', date: '2024-04-21', method: 'UPI' },
]

const statusColors = {
  completed: 'badge-active',
  pending: 'badge-pending',
  failed: 'badge-inactive',
}

function Transactions() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = mockTransactions.filter((t) => {
    const matchesSearch =
      t.store.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
    if (statusFilter !== 'all') return matchesSearch && t.status === statusFilter
    return matchesSearch
  })

  const totalRevenue = mockTransactions
    .filter((t) => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500 text-sm mt-1">All payment records across stores</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card flex items-center gap-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <TrendingUp size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Collected</p>
            <p className="text-xl font-bold text-gray-900">₹{totalRevenue.toLocaleString()}</p>
          </div>
        </div>
        <div className="stat-card flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <CreditCard size={20} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Transactions</p>
            <p className="text-xl font-bold text-gray-900">{mockTransactions.length}</p>
          </div>
        </div>
        <div className="stat-card flex items-center gap-4">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <CreditCard size={20} className="text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Failed / Pending</p>
            <p className="text-xl font-bold text-gray-900">
              {mockTransactions.filter((t) => t.status !== 'completed').length}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="form-input pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-input sm:w-44"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Store</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-400">No transactions found</td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id}>
                  <td className="font-mono text-indigo-600 font-medium">{t.id}</td>
                  <td className="font-medium text-gray-900">{t.store}</td>
                  <td className="text-gray-600">{t.type}</td>
                  <td className="font-semibold text-gray-900">₹{t.amount.toLocaleString()}</td>
                  <td className="text-gray-600">{t.method}</td>
                  <td className="text-gray-500">{t.date}</td>
                  <td>
                    <span className={statusColors[t.status]}>{t.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Transactions
