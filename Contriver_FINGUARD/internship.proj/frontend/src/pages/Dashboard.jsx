import React, { useState, useEffect } from 'react'
import { Shield, TrendingUp, AlertTriangle, DollarSign, Zap, Eye, RefreshCw, Activity } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import StatCard from '../components/StatCard'
import TransactionRow from '../components/TransactionRow'
import { fetchOverview, fetchTransactions, fetchChartData } from '../utils/api'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'rgba(7,7,15,0.97)', border: '1px solid rgba(77,240,197,0.22)', borderRadius: '12px', padding: '10px 14px', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
      <p style={{ color: 'rgba(238,242,255,0.45)', fontSize: '11px', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  )
}

const MetricPill = ({ icon: Icon, label, value, color, delay }) => (
  <div className="animate-fadeInUp card-glow" style={{
    animationDelay: `${delay}ms`, padding: '18px 22px',
    display: 'flex', alignItems: 'center', gap: '14px',
  }}>
    <div style={{
      width: '40px', height: '40px', borderRadius: '11px', flexShrink: 0,
      background: `${color}14`, border: `1px solid ${color}30`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={18} color={color} />
    </div>
    <div>
      <div style={{ fontSize: '11px', color: 'rgba(238,242,255,0.38)', marginBottom: '3px', letterSpacing: '0.04em' }}>{label}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '22px', fontWeight: 800, color, letterSpacing: '-0.03em', lineHeight: 1 }}>{value}</div>
    </div>
  </div>
)

export default function Dashboard() {
  const [overview, setOverview] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [chartData, setChartData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const loadData = async () => {
    try {
      const [ov, tx, cd] = await Promise.all([fetchOverview(), fetchTransactions(), fetchChartData()])
      setOverview(ov)
      setTransactions(tx.transactions.slice(0, 8))
      setChartData(cd)
    } catch (e) { console.error(e) } finally { setLoading(false); setRefreshing(false) }
  }

  useEffect(() => { loadData() }, [])
  useEffect(() => {
    const interval = setInterval(() => fetchTransactions().then(tx => setTransactions(tx.transactions.slice(0, 8))).catch(() => {}), 10000)
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => { setRefreshing(true); loadData() }

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="spinner" style={{ margin: '0 auto 20px' }} />
        <p style={{ color: 'rgba(238,242,255,0.35)', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', letterSpacing: '0.1em' }}>LOADING INTELLIGENCE...</p>
      </div>
    </div>
  )

  const hourlyData = chartData?.hourly?.filter((_, i) => i % 3 === 0) || []

  return (
    <div style={{ padding: '32px 36px', maxWidth: '1400px' }}>
      {/* Header */}
      <div className="animate-fadeInUp" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(77,240,197,0.5)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px', textTransform: 'uppercase' }}>Overview</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: 800, color: '#EEF2FF', letterSpacing: '-0.035em', lineHeight: 1 }}>
            Threat Dashboard
          </h1>
          <p style={{ color: 'rgba(238,242,255,0.4)', fontSize: '14px', marginTop: '6px' }}>Real-time financial crime monitoring & detection</p>
        </div>
        <button onClick={handleRefresh} className="btn-ghost" style={{ gap: '8px' }}>
          <RefreshCw size={14} style={{ animation: refreshing ? 'spin 0.8s linear infinite' : 'none' }} />
          Refresh
        </button>
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatCard icon={Zap}          label="Transactions Today" value={overview?.total_transactions?.toLocaleString() || '—'} sub="Last 24 hours"    color="#4DF0C5" trend={3.2}  delay={0} />
        <StatCard icon={AlertTriangle} label="Flagged Today"      value={overview?.flagged_today || '—'}                        sub="Requires review"  color="#FFAA00" trend={-1.8} delay={80} />
        <StatCard icon={Shield}        label="Blocked Today"      value={overview?.blocked_today || '—'}                        sub="Auto-blocked"     color="#FF5757" trend={5.1}  delay={160} />
        <StatCard icon={DollarSign}    label="Fraud Prevented"    value={`$${((overview?.fraud_prevented_amount || 0) / 1000).toFixed(0)}K`} sub="Estimated savings" color="#60ABFF" trend={12.4} delay={240} />
      </div>

      {/* Metric pills */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }}>
        <MetricPill icon={Eye}       label="Detection Rate"       value={`${overview?.detection_rate || 96.2}%`}      color="#4DF0C5" delay={320} />
        <MetricPill icon={TrendingUp} label="False Positive Rate" value={`${overview?.false_positive_rate || 2.1}%`}  color="#FFAA00" delay={380} />
        <MetricPill icon={Zap}       label="Avg Response Time"    value={`${overview?.avg_response_time_ms || 18}ms`} color="#60ABFF" delay={440} />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '18px', marginBottom: '24px' }}>
        <div className="card-glow animate-fadeInUp" style={{ animationDelay: '400ms', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: '#EEF2FF' }}>Transaction Volume by Hour</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[{ color: '#4DF0C5', label: 'Legit' }, { color: '#FF5757', label: 'Fraud' }].map(l => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'rgba(238,242,255,0.45)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: l.color }} />{l.label}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="gradFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF5757" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF5757" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradLegit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4DF0C5" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#4DF0C5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(77,240,197,0.05)" />
              <XAxis dataKey="hour" tick={{ fill: 'rgba(238,242,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={h => `${h}:00`} />
              <YAxis tick={{ fill: 'rgba(238,242,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="legitimate" name="Legitimate" stroke="#4DF0C5" strokeWidth={2} fill="url(#gradLegit)" dot={false} activeDot={{ r: 4, fill: '#4DF0C5', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="fraud" name="Fraud" stroke="#FF5757" strokeWidth={2} fill="url(#gradFraud)" dot={false} activeDot={{ r: 4, fill: '#FF5757', strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card-glow animate-fadeInUp" style={{ animationDelay: '460ms', padding: '24px' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: '#EEF2FF', marginBottom: '20px' }}>Fraud Rate by Category</h3>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={chartData?.by_category || []} layout="vertical" barSize={9}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(77,240,197,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fill: 'rgba(238,242,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ fill: 'rgba(238,242,255,0.45)', fontSize: 11 }} axisLine={false} tickLine={false} width={72} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="fraud_rate" name="Fraud Rate %" fill="#FF5757" radius={[0, 4, 4, 0]} background={{ fill: 'rgba(255,255,255,0.03)', radius: [0, 4, 4, 0] }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions table */}
      <div className="card-glow animate-fadeInUp" style={{ animationDelay: '520ms' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 22px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity size={16} color="#4DF0C5" />
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '15px', color: '#EEF2FF' }}>Recent Transactions</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12px', color: 'rgba(238,242,255,0.35)' }}>
            <div className="pulse-dot" style={{ width: '6px', height: '6px' }} />
            Live feed
          </div>
        </div>
        <div style={{ padding: '14px 22px 0', display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr', gap: '12px', borderBottom: '1px solid rgba(77,240,197,0.06)', paddingBottom: '10px', marginBottom: '4px' }}>
          {['Transaction', 'Amount', 'Location', 'Risk Score', 'Status'].map(h => (
            <span key={h} style={{ fontSize: '10px', letterSpacing: '0.12em', color: 'rgba(238,242,255,0.22)', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>{h}</span>
          ))}
        </div>
        <div>
          {transactions.map((txn, i) => <TransactionRow key={txn.id} txn={txn} index={i} />)}
        </div>
      </div>
    </div>
  )
}
