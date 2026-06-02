import React, { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { Search, Plus, MoreVertical, Store, CheckCircle, XCircle, RefreshCw } from 'lucide-react'
import { getAllStores, enableStoreBot, disableStoreBot } from '../services/api'

const mockStores = [
  { id: '1', name: 'TechMart Solutions', owner: 'Rahul Shah', email: 'rahul@techmart.com', phone: '+91 98765 43210', botEnabled: true, subscription: 'Pro', createdAt: '2024-01-15', revenue: 45200 },
  { id: '2', name: 'Fashion Hub', owner: 'Priya Mehta', email: 'priya@fashionhub.com', phone: '+91 87654 32109', botEnabled: true, subscription: 'Basic', createdAt: '2024-02-20', revenue: 18700 },
  { id: '3', name: 'LocalGrocer', owner: 'Amit Patel', email: 'amit@localgrocer.com', phone: '+91 76543 21098', botEnabled: false, subscription: 'Expired', createdAt: '2023-11-10', revenue: 8300 },
  { id: '4', name: 'ElectroPro', owner: 'Sneha Joshi', email: 'sneha@electropro.com', phone: '+91 65432 10987', botEnabled: true, subscription: 'Pro', createdAt: '2024-03-05', revenue: 32100 },
  { id: '5', name: 'BookWorld', owner: 'Vikram Singh', email: 'vikram@bookworld.com', phone: '+91 54321 09876', botEnabled: false, subscription: 'Basic', createdAt: '2024-04-12', revenue: 5600 },
]

function Stores() {
  const [stores, setStores] = useState(mockStores)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  const filtered = stores.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.owner.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
    if (filter === 'active') return matchesSearch && s.botEnabled
    if (filter === 'inactive') return matchesSearch && !s.botEnabled
    return matchesSearch
  })

  const handleToggleBot = async (store) => {
    try {
      if (store.botEnabled) {
        await disableStoreBot(store.id)
        toast.success(`Bot disabled for ${store.name}`)
      } else {
        await enableStoreBot(store.id, store.phone)
        toast.success(`Bot enabled for ${store.name}`)
      }
      setStores((prev) =>
        prev.map((s) => (s.id === store.id ? { ...s, botEnabled: !s.botEnabled } : s))
      )
    } catch {
      toast.error('Action failed. API not connected.')
      setStores((prev) =>
        prev.map((s) => (s.id === store.id ? { ...s, botEnabled: !s.botEnabled } : s))
      )
    }
  }

  const subColor = {
    Pro: 'badge-active',
    Basic: 'badge-pending',
    Expired: 'badge-inactive',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Store Management</h1>
          <p className="text-gray-500 text-sm mt-1">{stores.length} stores registered</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          Add Store
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search stores..."
            className="form-input pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'inactive'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                filter === f
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Store</th>
              <th>Owner</th>
              <th>Subscription</th>
              <th>Revenue</th>
              <th>Bot Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-400">
                  No stores found
                </td>
              </tr>
            ) : (
              filtered.map((store) => (
                <tr key={store.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <Store size={16} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{store.name}</p>
                        <p className="text-xs text-gray-400">{store.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="font-medium text-gray-700">{store.owner}</p>
                    <p className="text-xs text-gray-400">{store.phone}</p>
                  </td>
                  <td>
                    <span className={subColor[store.subscription] || 'badge-pending'}>
                      {store.subscription}
                    </span>
                  </td>
                  <td className="font-medium text-gray-900">₹{store.revenue.toLocaleString()}</td>
                  <td>
                    {store.botEnabled ? (
                      <span className="badge-active flex items-center gap-1 w-fit">
                        <CheckCircle size={12} /> Active
                      </span>
                    ) : (
                      <span className="badge-inactive flex items-center gap-1 w-fit">
                        <XCircle size={12} /> Inactive
                      </span>
                    )}
                  </td>
                  <td>
                    <button
                      onClick={() => handleToggleBot(store)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        store.botEnabled
                          ? 'bg-red-50 text-red-600 hover:bg-red-100'
                          : 'bg-green-50 text-green-600 hover:bg-green-100'
                      }`}
                    >
                      {store.botEnabled ? <XCircle size={12} /> : <CheckCircle size={12} />}
                      {store.botEnabled ? 'Disable Bot' : 'Enable Bot'}
                    </button>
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

export default Stores
