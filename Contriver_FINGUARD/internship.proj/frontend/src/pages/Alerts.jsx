import React, { useState } from 'react'
import { AlertTriangle, Bell, XCircle, CheckCircle, Clock, ShieldAlert } from 'lucide-react'

const mockAlerts = [
  { id: 1, severity: 'HIGH',   type: 'Velocity Spike',          message: 'Account ACC-4821 performed 18 transactions in the last hour — exceeding normal threshold by 6x.', time: '2 mins ago',  status: 'NEW',      amount: '$8,400' },
  { id: 2, severity: 'HIGH',   type: 'International Anomaly',   message: 'Card ending in 9834 used in Tokyo 30 minutes after a transaction in New York.', time: '8 mins ago',  status: 'NEW',      amount: '$2,150' },
  { id: 3, severity: 'MEDIUM', type: 'Large Amount Deviation',  message: 'Transaction 3.4x above customer average detected on Account ACC-7711.', time: '15 mins ago', status: 'REVIEWING', amount: '$5,670' },
  { id: 4, severity: 'MEDIUM', type: 'New Device Login',        message: 'Login from new device in Lagos, Nigeria. No prior activity from this region.', time: '22 mins ago', status: 'REVIEWING', amount: '$320' },
  { id: 5, severity: 'LOW',    type: 'Multiple Failed Attempts', message: '4 consecutive failed PIN attempts on card ending in 2201.', time: '35 mins ago', status: 'RESOLVED',  amount: '$0' },
  { id: 6, severity: 'HIGH',   type: 'Suspicious Merchant',     message: 'Transaction to flagged international merchant category detected.', time: '47 mins ago', status: 'RESOLVED',  amount: '$1,890' },
  { id: 7, severity: 'MEDIUM', type: 'Round Amount Pattern',    message: 'Series of exactly $1,000 transfers detected — possible structuring.', time: '1 hr ago',     status: 'RESOLVED',  amount: '$5,000' },
  { id: 8, severity: 'LOW',    type: 'Unusual Merchant Category', message: 'First-time purchase in electronics category above $3,000.', time: '2 hrs ago',    status: 'RESOLVED',  amount: '$3,240' },
]

const severityConfig = {
  HIGH:   { color: '#FF5757', bg: 'rgba(255,87,87,0.07)',   border: 'rgba(255,87,87,0.18)',   icon: XCircle,       glow: 'rgba(255,87,87,0.12)' },
  MEDIUM: { color: '#FFAA00', bg: 'rgba(255,170,0,0.07)',   border: 'rgba(255,170,0,0.18)',   icon: AlertTriangle, glow: 'rgba(255,170,0,0.1)' },
  LOW:    { color: '#60ABFF', bg: 'rgba(96,171,255,0.07)',  border: 'rgba(96,171,255,0.18)',  icon: Bell,          glow: 'rgba(96,171,255,0.1)' },
}
const statusConfig = {
  NEW:       { color: '#FF5757', label: 'New Alert',    bg: 'rgba(255,87,87,0.1)',  border: 'rgba(255,87,87,0.2)' },
  REVIEWING: { color: '#FFAA00', label: 'Under Review', bg: 'rgba(255,170,0,0.1)', border: 'rgba(255,170,0,0.2)' },
  RESOLVED:  { color: '#4DF0C5', label: 'Resolved',     bg: 'rgba(77,240,197,0.1)', border: 'rgba(77,240,197,0.2)' },
}

export default function Alerts() {
  const [filter, setFilter] = useState('ALL')
  const [alerts, setAlerts] = useState(mockAlerts)

  const filtered = filter === 'ALL' ? alerts : alerts.filter(a =>
    filter === 'RESOLVED' ? a.status === 'RESOLVED' : a.status !== 'RESOLVED'
  )
  const resolve = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'RESOLVED' } : a))

  const summaryStats = [
    { label: 'High Priority', count: alerts.filter(a => a.severity === 'HIGH' && a.status !== 'RESOLVED').length, color: '#FF5757', bg: 'rgba(255,87,87,0.08)', border: 'rgba(255,87,87,0.18)' },
    { label: 'Under Review',  count: alerts.filter(a => a.status === 'REVIEWING').length,                          color: '#FFAA00', bg: 'rgba(255,170,0,0.08)', border: 'rgba(255,170,0,0.18)' },
    { label: 'Resolved Today', count: alerts.filter(a => a.status === 'RESOLVED').length,                          color: '#4DF0C5', bg: 'rgba(77,240,197,0.08)', border: 'rgba(77,240,197,0.18)' },
  ]

  return (
    <div style={{ padding: '32px 36px', maxWidth: '1100px' }}>
      {/* Header */}
      <div className="animate-fadeInUp" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(77,240,197,0.5)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px', textTransform: 'uppercase' }}>Security</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: 800, color: '#EEF2FF', letterSpacing: '-0.035em', lineHeight: 1 }}>Alert Center</h1>
          <p style={{ color: 'rgba(238,242,255,0.4)', fontSize: '14px', marginTop: '6px' }}>Security alerts and anomaly notifications</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 14px', background: 'rgba(255,87,87,0.08)', border: '1px solid rgba(255,87,87,0.18)', borderRadius: '11px' }}>
          <ShieldAlert size={14} color="#FF5757" />
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#FF5757' }}>{alerts.filter(a => a.status === 'NEW').length} Active Alerts</span>
        </div>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '22px' }}>
        {summaryStats.map((s, i) => (
          <div key={i} className="animate-fadeInUp card-glow" style={{
            animationDelay: `${i * 60}ms`, padding: '18px 22px',
            display: 'flex', alignItems: 'center', gap: '16px',
            borderColor: s.border, background: s.bg,
          }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '36px', fontWeight: 800, color: s.color, letterSpacing: '-0.04em', textShadow: `0 0 24px ${s.color}50`, lineHeight: 1 }}>{s.count}</div>
            <div style={{ fontSize: '13px', color: 'rgba(238,242,255,0.55)', fontWeight: 500, lineHeight: 1.3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
        <div className="segment-control">
          {['ALL', 'ACTIVE', 'RESOLVED'].map(f => (
            <button key={f} className={`segment-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filtered.map((alert, i) => {
          const sc = severityConfig[alert.severity]
          const stc = statusConfig[alert.status]
          const Icon = sc.icon
          const isResolved = alert.status === 'RESOLVED'

          return (
            <div key={alert.id} className="animate-fadeInUp" style={{
              animationDelay: `${i * 45}ms`,
              background: sc.bg, border: `1px solid ${sc.border}`,
              borderRadius: '16px', padding: '18px 22px',
              opacity: isResolved ? 0.55 : 1,
              transition: 'all 0.3s',
              boxShadow: !isResolved ? `0 4px 24px ${sc.glow}` : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '11px', flexShrink: 0,
                  background: `${sc.color}18`, border: `1px solid ${sc.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: !isResolved ? `0 0 16px ${sc.color}30` : 'none',
                }}>
                  <Icon size={17} color={sc.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '7px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontSize: '14px', fontWeight: 700, color: sc.color }}>{alert.type}</span>
                    <span style={{
                      fontSize: '10px', fontWeight: 800, color: sc.color,
                      background: `${sc.color}18`, border: `1px solid ${sc.color}30`,
                      padding: '2px 8px', borderRadius: '5px', letterSpacing: '0.08em',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}>{alert.severity}</span>
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px', padding: '3px 10px', background: stc.bg, border: `1px solid ${stc.border}`, borderRadius: '6px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: stc.color, boxShadow: `0 0 6px ${stc.color}` }} />
                      <span style={{ fontSize: '11px', fontWeight: 700, color: stc.color }}>{stc.label}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', color: 'rgba(238,242,255,0.6)', lineHeight: 1.6, marginBottom: '12px' }}>{alert.message}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11px', color: 'rgba(238,242,255,0.3)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={11} /> {alert.time}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(238,242,255,0.45)', fontFamily: 'JetBrains Mono, monospace' }}>{alert.amount}</span>
                    {!isResolved && (
                      <button onClick={() => resolve(alert.id)} style={{
                        marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px',
                        background: 'rgba(77,240,197,0.09)', border: '1px solid rgba(77,240,197,0.22)',
                        color: '#4DF0C5', borderRadius: '8px', padding: '6px 14px', cursor: 'pointer',
                        fontSize: '11px', fontWeight: 700, transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif',
                      }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(77,240,197,0.16)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(77,240,197,0.2)' }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(77,240,197,0.09)'; e.currentTarget.style.boxShadow = 'none' }}>
                        <CheckCircle size={12} /> Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
