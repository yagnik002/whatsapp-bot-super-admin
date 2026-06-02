import React, { useState, useEffect } from 'react'
import { Activity, Server, Database, Wifi, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react'

const initialMetrics = {
  apiStatus: 'healthy',
  dbStatus: 'healthy',
  whatsappStatus: 'degraded',
  cpuUsage: 34,
  memoryUsage: 61,
  diskUsage: 45,
  apiLatency: 142,
  errorRate: 0.8,
  requestsPerMin: 287,
}

const errorLogs = [
  { id: 1, level: 'ERROR', message: 'WhatsApp API timeout for store TechMart', time: '10:42:15', count: 3 },
  { id: 2, level: 'WARN', message: 'High memory usage on worker-02', time: '10:38:02', count: 1 },
  { id: 3, level: 'ERROR', message: 'Payment gateway connection refused', time: '09:55:44', count: 2 },
  { id: 4, level: 'INFO', message: 'Scheduled cleanup completed', time: '09:00:00', count: 1 },
]

function StatusBadge({ status }) {
  const map = {
    healthy: { cls: 'text-green-600 bg-green-50', label: 'Healthy', icon: CheckCircle },
    degraded: { cls: 'text-yellow-600 bg-yellow-50', label: 'Degraded', icon: AlertTriangle },
    down: { cls: 'text-red-600 bg-red-50', label: 'Down', icon: AlertTriangle },
  }
  const { cls, label, icon: Icon } = map[status] || map.healthy
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${cls}`}>
      <Icon size={12} /> {label}
    </span>
  )
}

function UsageBar({ label, value, color }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{label}</span>
        <span className="font-semibold text-gray-900">{value}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full">
        <div
          className={`h-2 rounded-full transition-all ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

function Monitoring() {
  const [metrics, setMetrics] = useState(initialMetrics)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const refresh = () => {
    setMetrics((prev) => ({
      ...prev,
      cpuUsage: Math.floor(20 + Math.random() * 60),
      memoryUsage: Math.floor(40 + Math.random() * 40),
      apiLatency: Math.floor(80 + Math.random() * 200),
      requestsPerMin: Math.floor(200 + Math.random() * 200),
    }))
    setLastUpdated(new Date())
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Monitoring</h1>
          <p className="text-gray-500 text-sm mt-1">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <button onClick={refresh} className="btn-secondary flex items-center gap-2">
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Service Status */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'API Server', status: metrics.apiStatus, icon: Server },
          { label: 'Database', status: metrics.dbStatus, icon: Database },
          { label: 'WhatsApp API', status: metrics.whatsappStatus, icon: Wifi },
        ].map(({ label, status, icon: Icon }) => (
          <div key={label} className="stat-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Icon size={18} className="text-gray-600" />
              </div>
              <span className="font-medium text-gray-900">{label}</span>
            </div>
            <StatusBadge status={status} />
          </div>
        ))}
      </div>

      {/* Resource Usage */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Activity size={18} className="text-indigo-600" />
          Resource Usage
        </h2>
        <div className="space-y-4">
          <UsageBar label="CPU Usage" value={metrics.cpuUsage} color="bg-blue-500" />
          <UsageBar label="Memory Usage" value={metrics.memoryUsage} color="bg-purple-500" />
          <UsageBar label="Disk Usage" value={metrics.diskUsage} color="bg-indigo-500" />
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card text-center">
          <p className="text-sm text-gray-500 mb-1">API Latency</p>
          <p className="text-3xl font-bold text-gray-900">{metrics.apiLatency}<span className="text-lg text-gray-400">ms</span></p>
        </div>
        <div className="stat-card text-center">
          <p className="text-sm text-gray-500 mb-1">Error Rate</p>
          <p className="text-3xl font-bold text-gray-900">{metrics.errorRate}<span className="text-lg text-gray-400">%</span></p>
        </div>
        <div className="stat-card text-center">
          <p className="text-sm text-gray-500 mb-1">Requests/min</p>
          <p className="text-3xl font-bold text-gray-900">{metrics.requestsPerMin}</p>
        </div>
      </div>

      {/* Error Logs */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Logs</h2>
        <div className="space-y-2">
          {errorLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 font-mono text-sm">
              <span
                className={`px-2 py-0.5 rounded text-xs font-bold flex-shrink-0 ${
                  log.level === 'ERROR'
                    ? 'bg-red-100 text-red-700'
                    : log.level === 'WARN'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                {log.level}
              </span>
              <span className="text-gray-500 flex-shrink-0">{log.time}</span>
              <span className="text-gray-800 flex-1">{log.message}</span>
              {log.count > 1 && (
                <span className="text-xs text-gray-400 flex-shrink-0">×{log.count}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Monitoring
