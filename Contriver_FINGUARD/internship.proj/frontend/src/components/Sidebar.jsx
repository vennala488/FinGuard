import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, Search, BarChart3, Settings, Shield, Activity, AlertTriangle, ChevronRight } from 'lucide-react'

const navItems = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard',      badge: null },
  { to: '/transactions', icon: Activity,        label: 'Live Feed',      badge: 'LIVE' },
  { to: '/predict',      icon: Search,          label: 'Fraud Analyzer', badge: null },
  { to: '/analytics',    icon: BarChart3,       label: 'Analytics',      badge: null },
  { to: '/alerts',       icon: AlertTriangle,   label: 'Alerts',         badge: '3' },
  { to: '/settings',     icon: Settings,        label: 'Settings',       badge: null },
]

export default function Sidebar() {
  const location = useLocation()
  const [hovered, setHovered] = useState(null)

  return (
    <aside style={{
      width: '260px', minHeight: '100vh',
      background: 'rgba(7,7,15,0.97)',
      borderRight: '1px solid rgba(77,240,197,0.09)',
      backdropFilter: 'blur(32px)',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 50,
    }}>
      <div style={{ height: '2px', background: 'linear-gradient(90deg, transparent, rgba(77,240,197,0.6) 40%, rgba(96,171,255,0.4) 70%, transparent)', flexShrink: 0 }} />

      <div style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {/* Logo */}
        <div style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '11px',
              background: 'linear-gradient(135deg, #4DF0C5 0%, #00A888 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(77,240,197,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
              flexShrink: 0,
            }}>
              <Shield size={18} color="#030310" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '17px', color: '#EEF2FF', letterSpacing: '-0.03em', lineHeight: 1 }}>FinGuard</div>
              <div style={{ fontSize: '9.5px', color: 'rgba(77,240,197,0.55)', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.14em', marginTop: '3px' }}>CRIME DETECTION</div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '9.5px', letterSpacing: '0.16em', color: 'rgba(238,242,255,0.2)', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', marginBottom: '8px', paddingLeft: '4px' }}>Navigation</div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '3px', flex: 1 }}>
          {navItems.map(({ to, icon: Icon, label, badge }) => {
            const isActive = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
            return (
              <NavLink key={to} to={to} className={`nav-link ${isActive ? 'active' : ''}`}
                onMouseEnter={() => setHovered(to)} onMouseLeave={() => setHovered(null)}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '9px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isActive ? 'rgba(77,240,197,0.12)' : hovered === to ? 'rgba(77,240,197,0.06)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${isActive ? 'rgba(77,240,197,0.2)' : 'rgba(255,255,255,0.05)'}`,
                  transition: 'all 0.2s', flexShrink: 0,
                }}>
                  <Icon size={14} color={isActive ? '#4DF0C5' : hovered === to ? 'rgba(238,242,255,0.7)' : 'rgba(238,242,255,0.4)'} />
                </div>
                <span style={{ flex: 1 }}>{label}</span>
                {badge === 'LIVE' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div className="pulse-dot" style={{ width: '5px', height: '5px' }} />
                    <span style={{ fontSize: '9px', fontFamily: 'JetBrains Mono, monospace', color: '#4DF0C5', letterSpacing: '0.08em' }}>LIVE</span>
                  </div>
                )}
                {badge && badge !== 'LIVE' && (
                  <div style={{ minWidth: '18px', height: '18px', borderRadius: '6px', background: 'rgba(255,87,87,0.18)', border: '1px solid rgba(255,87,87,0.3)', color: '#FF5757', fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{badge}</div>
                )}
                {isActive && !badge && <ChevronRight size={12} color="rgba(77,240,197,0.5)" />}
              </NavLink>
            )
          })}
        </nav>

        {/* System status */}
        <div style={{ marginTop: '20px', padding: '14px 16px', borderRadius: '14px', background: 'linear-gradient(135deg, rgba(77,240,197,0.06), rgba(77,240,197,0.02))', border: '1px solid rgba(77,240,197,0.12)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <div className="pulse-dot" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#4DF0C5', fontFamily: 'Syne, sans-serif' }}>System Active</span>
          </div>
          {[{ label: 'ML Model', value: 'v2.1 running' }, { label: 'Monitor', value: 'Real-time ON' }].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <span style={{ fontSize: '11px', color: 'rgba(238,242,255,0.3)' }}>{item.label}</span>
              <span style={{ fontSize: '11px', color: 'rgba(77,240,197,0.65)', fontFamily: 'JetBrains Mono, monospace' }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
