import React, { useState, useEffect, useRef } from 'react'
import { RefreshCw, Filter, Activity } from 'lucide-react'
import TransactionRow from '../components/TransactionRow'
import { fetchTransactions } from '../utils/api'

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const intervalRef = useRef()

  const load = async () => {
    try { const data = await fetchTransactions(); setTransactions(data.transactions) }
    catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])
  useEffect(() => {
    if (autoRefresh) { intervalRef.current = setInterval(load, 8000) }
    else { clearInterval(intervalRef.current) }
    return () => clearInterval(intervalRef.current)
  }, [autoRefresh])

  const filtered = filter === 'ALL' ? transactions : transactions.filter(t => t.status === filter)
  const counts = {
    ALL: transactions.length,
    APPROVE: transactions.filter(t => t.status === 'APPROVE').length,
    FLAG: transactions.filter(t => t.status === 'FLAG').length,
    BLOCK: transactions.filter(t => t.status === 'BLOCK').length,
  }
  const filterColors = { ALL: '#EEF2FF', APPROVE: '#4DF0C5', FLAG: '#FFAA00', BLOCK: '#FF5757' }

  return (
    <div style={{ padding: '32px 36px', maxWidth: '1300px' }}>
      {/* Header */}
      <div className="animate-fadeInUp" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(77,240,197,0.5)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px', textTransform: 'uppercase' }}>Monitoring</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: 800, color: '#EEF2FF', letterSpacing: '-0.035em', lineHeight: 1 }}>Live Transaction Feed</h1>
          <p style={{ color: 'rgba(238,242,255,0.4)', fontSize: '14px', marginTop: '6px' }}>Real-time stream of all processed transactions</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {/* Auto refresh toggle */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '9px', cursor: 'pointer' }}>
            <div onClick={() => setAutoRefresh(p => !p)} style={{
              width: '38px', height: '22px', borderRadius: '11px',
              background: autoRefresh ? 'linear-gradient(135deg, #4DF0C5, #00A888)' : 'rgba(255,255,255,0.08)',
              border: `1px solid ${autoRefresh ? '#4DF0C5' : 'rgba(255,255,255,0.12)'}`,
              position: 'relative', cursor: 'pointer', transition: 'all 0.25s',
              boxShadow: autoRefresh ? '0 0 16px rgba(77,240,197,0.35)' : 'none',
            }}>
              <div style={{
                width: '16px', height: '16px', borderRadius: '50%', background: 'white',
                position: 'absolute', top: '2px', left: autoRefresh ? '19px' : '2px',
                transition: 'left 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
              }} />
            </div>
            <span style={{ fontSize: '13px', color: 'rgba(238,242,255,0.6)', fontWeight: 500 }}>Auto Refresh</span>
          </label>
          <button onClick={load} className="btn-ghost">
            <RefreshCw size={13} /> Refresh
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { key: 'ALL',     label: 'Total',    icon: Activity },
          { key: 'APPROVE', label: 'Approved', icon: null },
          { key: 'FLAG',    label: 'Flagged',  icon: null },
          { key: 'BLOCK',   label: 'Blocked',  icon: null },
        ].map(({ key, label }, i) => (
          <div key={key} className="animate-fadeInUp card-glow" style={{
            animationDelay: `${i * 60}ms`, padding: '16px 20px',
            cursor: 'pointer', borderColor: filter === key ? `${filterColors[key]}35` : undefined,
            background: filter === key ? `${filterColors[key]}08` : undefined,
          }} onClick={() => setFilter(key)}>
            <div style={{ fontSize: '10px', color: 'rgba(238,242,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace', marginBottom: '6px' }}>{label}</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 800, color: filterColors[key] }}>{counts[key]}</div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div className="segment-control">
          {['ALL', 'APPROVE', 'FLAG', 'BLOCK'].map(f => (
            <button key={f} className={`segment-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)} style={{ color: filter === f ? filterColors[f] : undefined }}>
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'rgba(238,242,255,0.3)', fontFamily: 'JetBrains Mono, monospace' }}>
          <Filter size={11} />
          {filtered.length} transactions
        </div>
      </div>

      {/* Table */}
      <div className="card-glow animate-fadeInUp" style={{ animationDelay: '280ms' }}>
        <div style={{ padding: '14px 22px 12px', display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr', gap: '12px', borderBottom: '1px solid rgba(77,240,197,0.07)' }}>
          {['Transaction', 'Amount', 'Location', 'Risk Score', 'Status'].map(h => (
            <span key={h} style={{ fontSize: '10px', letterSpacing: '0.12em', color: 'rgba(238,242,255,0.22)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>{h}</span>
          ))}
        </div>
        {loading ? (
          <div style={{ padding: '60px', textAlign: 'center' }}>
            <div className="spinner" style={{ margin: '0 auto 16px' }} />
            <p style={{ color: 'rgba(238,242,255,0.3)', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}>Loading transactions...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: 'rgba(238,242,255,0.3)', fontSize: '13px' }}>No transactions matching filter</div>
        ) : (
          filtered.map((txn, i) => <TransactionRow key={txn.id + i} txn={txn} index={i} />)
        )}
      </div>
    </div>
  )
}
