import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { Search, UserPlus, Trash2, Shield, User } from 'lucide-react'

const mockUsers = [
  { id: '1', name: 'Rahul Shah', email: 'rahul@techmart.com', role: 'StoreAdmin', store: 'TechMart Solutions', lastLogin: '2024-05-20', status: 'active' },
  { id: '2', name: 'Priya Mehta', email: 'priya@fashionhub.com', role: 'StoreAdmin', store: 'Fashion Hub', lastLogin: '2024-05-19', status: 'active' },
  { id: '3', name: 'Karan Desai', email: 'karan@techmart.com', role: 'Staff', store: 'TechMart Solutions', lastLogin: '2024-05-18', status: 'active' },
  { id: '4', name: 'Anita Roy', email: 'anita@localgrocer.com', role: 'StoreAdmin', store: 'LocalGrocer', lastLogin: '2024-04-30', status: 'inactive' },
  { id: '5', name: 'Suresh Kumar', email: 'suresh@electropro.com', role: 'Staff', store: 'ElectroPro', lastLogin: '2024-05-21', status: 'active' },
]

const roleColors = {
  SuperAdmin: 'bg-purple-100 text-purple-800',
  StoreAdmin: 'bg-indigo-100 text-indigo-800',
  Staff: 'bg-blue-100 text-blue-800',
}

function Users() {
  const [users, setUsers] = useState(mockUsers)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.store.toLowerCase().includes(search.toLowerCase())
    if (roleFilter !== 'all') return matchesSearch && u.role === roleFilter
    return matchesSearch
  })

  const handleDelete = (user) => {
    if (!confirm(`Remove user "${user.name}"?`)) return
    setUsers((prev) => prev.filter((u) => u.id !== user.id))
    toast.success('User removed')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500 text-sm mt-1">{users.length} users across all stores</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <UserPlus size={16} />
          Add User
        </button>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            className="form-input pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-input sm:w-44"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">All Roles</option>
          <option value="StoreAdmin">Store Admin</option>
          <option value="Staff">Staff</option>
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Store</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-400">No users found</td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
                        {user.role === 'StoreAdmin'
                          ? <Shield size={16} className="text-indigo-600" />
                          : <User size={16} className="text-indigo-600" />
                        }
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColors[user.role] || 'bg-gray-100 text-gray-800'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="text-gray-700">{user.store}</td>
                  <td>
                    <span className={user.status === 'active' ? 'badge-active' : 'badge-inactive'}>
                      {user.status}
                    </span>
                  </td>
                  <td className="text-gray-500">{user.lastLogin}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(user)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={15} />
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

export default Users
