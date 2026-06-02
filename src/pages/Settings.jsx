import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { Save, Mail, CreditCard, Key, Bell, Shield } from 'lucide-react'

function SettingsSection({ title, icon: Icon, children }) {
  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Icon size={18} className="text-indigo-600" />
        {title}
      </h2>
      {children}
    </div>
  )
}

function Settings() {
  const [emailConfig, setEmailConfig] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    senderEmail: 'noreply@whatsappbot.com',
    senderName: 'WhatsApp Bot ERP',
  })

  const [paymentConfig, setPaymentConfig] = useState({
    razorpayKeyId: 'rzp_live_xxxxx',
    razorpayKeySecret: '••••••••••••',
    currency: 'INR',
  })

  const [notifConfig, setNotifConfig] = useState({
    newStoreAlert: true,
    paymentAlert: true,
    systemErrorAlert: true,
    weeklyReport: false,
  })

  const [securityConfig, setSecurityConfig] = useState({
    sessionTimeout: '30',
    maxLoginAttempts: '5',
    twoFactorRequired: false,
  })

  const handleSave = (section) => {
    toast.success(`${section} settings saved`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Configure system-wide settings</p>
      </div>

      {/* Email */}
      <SettingsSection title="Email Configuration" icon={Mail}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(emailConfig).map(([key, val]) => (
            <div key={key}>
              <label className="form-label capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
              <input
                type="text"
                className="form-input"
                value={val}
                onChange={(e) => setEmailConfig((p) => ({ ...p, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>
        <button
          onClick={() => handleSave('Email')}
          className="btn-primary mt-4 flex items-center gap-2"
        >
          <Save size={16} /> Save Email Settings
        </button>
      </SettingsSection>

      {/* Payment */}
      <SettingsSection title="Payment Gateway" icon={CreditCard}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Razorpay Key ID</label>
            <input
              type="text"
              className="form-input"
              value={paymentConfig.razorpayKeyId}
              onChange={(e) => setPaymentConfig((p) => ({ ...p, razorpayKeyId: e.target.value }))}
            />
          </div>
          <div>
            <label className="form-label">Razorpay Key Secret</label>
            <input
              type="password"
              className="form-input"
              value={paymentConfig.razorpayKeySecret}
              onChange={(e) => setPaymentConfig((p) => ({ ...p, razorpayKeySecret: e.target.value }))}
            />
          </div>
          <div>
            <label className="form-label">Currency</label>
            <select
              className="form-input"
              value={paymentConfig.currency}
              onChange={(e) => setPaymentConfig((p) => ({ ...p, currency: e.target.value }))}
            >
              <option value="INR">INR - Indian Rupee</option>
              <option value="USD">USD - US Dollar</option>
            </select>
          </div>
        </div>
        <button
          onClick={() => handleSave('Payment')}
          className="btn-primary mt-4 flex items-center gap-2"
        >
          <Save size={16} /> Save Payment Settings
        </button>
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection title="Notification Preferences" icon={Bell}>
        <div className="space-y-3">
          {Object.entries(notifConfig).map(([key, val]) => (
            <label key={key} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1')}
              </span>
              <button
                onClick={() => setNotifConfig((p) => ({ ...p, [key]: !p[key] }))}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  val ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    val ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </label>
          ))}
        </div>
        <button
          onClick={() => handleSave('Notification')}
          className="btn-primary mt-4 flex items-center gap-2"
        >
          <Save size={16} /> Save Notification Settings
        </button>
      </SettingsSection>

      {/* Security */}
      <SettingsSection title="Security Settings" icon={Shield}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label">Session Timeout (minutes)</label>
            <input
              type="number"
              className="form-input"
              value={securityConfig.sessionTimeout}
              onChange={(e) => setSecurityConfig((p) => ({ ...p, sessionTimeout: e.target.value }))}
            />
          </div>
          <div>
            <label className="form-label">Max Login Attempts</label>
            <input
              type="number"
              className="form-input"
              value={securityConfig.maxLoginAttempts}
              onChange={(e) => setSecurityConfig((p) => ({ ...p, maxLoginAttempts: e.target.value }))}
            />
          </div>
        </div>
        <label className="flex items-center gap-3 mt-4 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 text-indigo-600 rounded"
            checked={securityConfig.twoFactorRequired}
            onChange={(e) => setSecurityConfig((p) => ({ ...p, twoFactorRequired: e.target.checked }))}
          />
          <span className="text-sm font-medium text-gray-700">
            Require Two-Factor Authentication for Super Admin
          </span>
        </label>
        <button
          onClick={() => handleSave('Security')}
          className="btn-primary mt-4 flex items-center gap-2"
        >
          <Save size={16} /> Save Security Settings
        </button>
      </SettingsSection>
    </div>
  )
}

export default Settings
