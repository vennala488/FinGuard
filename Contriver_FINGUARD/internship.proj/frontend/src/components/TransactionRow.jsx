import React, { useState } from 'react'
import { ShoppingCart, Globe, Fuel, Utensils, Laptop, CreditCard, Building } from 'lucide-react'

const catIcons = { grocery: ShoppingCart, online: Globe, gas: Fuel, restaurant: Utensils, electronics: Laptop, travel: Globe, atm: Building }
const catColors = { grocery: '#4DF0C5', online: '#60ABFF', gas: '#FFAA00', restaurant: '#FF5757', electronics: '#B47EFF', travel: '#60ABFF', atm: '#FFAA00' }

const statusConfig = {
  APPROVE: { label: 'Approved', className: 'status-approve', dot: '#4DF0C5', glow: 'rgba(77,240,197,0.3)' },
  FLAG:    { label: 'Flagged',  className: 'status-flag',    dot: '#FFAA00', glow: 'rgba(255,170,0,0.3)' },
  BLOCK:   { label: 'Blocked',  className: 'status-block',   dot: '#FF5757', glow: 'rgba(255,87,87,0.3)' },
}

export default function TransactionRow({ txn, index }) {
  const [hovered, setHovered] = useState(false)
  const Icon = catIcons[txn.category] || CreditCard
  const iconColor = catColors[txn.category] || '#4DF0C5'
  const config = statusConfig[txn.status] || statusConfig.APPROVE
  const time = new Date(txn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const riskColor = txn.risk_score > 70 ? '#FF5757' : txn.risk_score > 35 ? '#FFAA00' : '#4DF0C5'

  return (
    <div
      className="animate-fadeInUp"
      style={{
        animationDelay: `${index * 40}ms`,
        display: 'grid',
        gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr',
        alignItems: 'center',
        padding: '13px 22px',
        borderBottom: '1px solid rgba(77,240,197,0.04)',
        transition: 'background 0.18s, border-color 0.18s',
        background: hovered ? 'rgba(77,240,197,0.025)' : 'transparent',
        gap: '12px',
        cursor: 'default',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Merchant */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: `rgba(${iconColor === '#4DF0C5' ? '77,240,197' : iconColor === '#60ABFF' ? '96,171,255' : iconColor === '#FFAA00' ? '255,170,0' : iconColor === '#FF5757' ? '255,87,87' : '180,126,255'},0.1)`,
          border: `1px solid ${iconColor}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          transition: 'all 0.2s',
          boxShadow: hovered ? `0 0 12px ${iconColor}30` : 'none',
        }}>
          <Icon size={15} color={iconColor} />
        </div>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: hovered ? '#EEF2FF' : 'rgba(238,242,255,0.85)' }}>{txn.merchant}</div>
          <div style={{ fontSize: '10.5px', color: 'rgba(238,242,255,0.3)', fontFamily: 'JetBrains Mono, monospace', marginTop: '1px' }}>{txn.id}</div>
        </div>
      </div>

      {/* Amount */}
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700, color: '#EEF2FF', letterSpacing: '-0.02em' }}>
        ${txn.amount.toLocaleString()}
      </div>

      {/* Location */}
      <div>
        <div style={{ fontSize: '12px', color: 'rgba(238,242,255,0.5)', fontWeight: 500 }}>{txn.location}</div>
        <div style={{ fontSize: '11px', color: 'rgba(238,242,255,0.28)', marginTop: '1px', fontFamily: 'JetBrains Mono, monospace' }}>{time}</div>
      </div>

      {/* Risk score */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
        <div style={{ flex: 1 }}>
          <div className="risk-bar">
            <div className="risk-bar-fill" style={{
              width: `${txn.risk_score}%`,
              background: txn.risk_score > 70
                ? 'linear-gradient(90deg, #FF5757, #FF3333)'
                : txn.risk_score > 35
                ? 'linear-gradient(90deg, #FFAA00, #FF8800)'
                : 'linear-gradient(90deg, #4DF0C5, #00C89A)',
            }} />
          </div>
        </div>
        <span style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', color: riskColor, minWidth: '28px', textAlign: 'right' }}>
          {txn.risk_score}
        </span>
      </div>

      {/* Status */}
      <div>
        <span className={config.className} style={{
          display: 'inline-flex', alignItems: 'center', gap: '5px',
          padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 700,
          letterSpacing: '0.04em', boxShadow: hovered ? `0 0 12px ${config.glow}` : 'none',
          transition: 'box-shadow 0.2s',
        }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: config.dot, boxShadow: `0 0 6px ${config.dot}` }} />
          {config.label}
        </span>
      </div>
    </div>
  )
}
