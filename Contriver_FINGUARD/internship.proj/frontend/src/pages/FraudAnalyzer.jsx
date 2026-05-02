import React, { useState } from 'react'
import { Search, AlertTriangle, CheckCircle, XCircle, Zap, Info, Sparkles } from 'lucide-react'
import { predictTransaction } from '../utils/api'

const initialForm = {
  amount: '', hour: new Date().getHours(), day_of_week: new Date().getDay(),
  merchant_category: 'grocery', location_variance: '0.5', velocity_1h: '1',
  velocity_24h: '5', avg_amount_7d: '120', failed_attempts: '0',
  new_device: false, international: false, card_type: 'credit',
}

const decisionConfig = {
  APPROVE: { icon: CheckCircle, color: '#4DF0C5', bg: 'rgba(77,240,197,0.07)',  border: 'rgba(77,240,197,0.22)',  label: 'Transaction Approved',  glow: 'rgba(77,240,197,0.2)' },
  FLAG:    { icon: AlertTriangle, color: '#FFAA00', bg: 'rgba(255,170,0,0.07)', border: 'rgba(255,170,0,0.22)',   label: 'Transaction Flagged',   glow: 'rgba(255,170,0,0.2)' },
  BLOCK:   { icon: XCircle,       color: '#FF5757', bg: 'rgba(255,87,87,0.07)', border: 'rgba(255,87,87,0.22)',   label: 'Transaction Blocked',   glow: 'rgba(255,87,87,0.2)' },
}

const Toggle = ({ value, onChange }) => (
  <div onClick={onChange} style={{
    width: '42px', height: '24px', borderRadius: '12px',
    background: value ? 'linear-gradient(135deg, #4DF0C5, #00A888)' : 'rgba(255,255,255,0.08)',
    border: `1px solid ${value ? 'rgba(77,240,197,0.5)' : 'rgba(255,255,255,0.12)'}`,
    position: 'relative', cursor: 'pointer', transition: 'all 0.25s',
    boxShadow: value ? '0 0 16px rgba(77,240,197,0.35)' : 'none', flexShrink: 0,
  }}>
    <div style={{
      width: '18px', height: '18px', borderRadius: '50%', background: 'white',
      position: 'absolute', top: '2px', left: value ? '21px' : '2px',
      transition: 'left 0.25s cubic-bezier(0.34,1.56,0.64,1)',
      boxShadow: '0 1px 4px rgba(0,0,0,0.35)',
    }} />
  </div>
)

const Label = ({ children }) => (
  <label style={{ fontSize: '10.5px', color: 'rgba(238,242,255,0.42)', marginBottom: '6px', display: 'block', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
    {children}
  </label>
)

export default function FraudAnalyzer() {
  const [form, setForm] = useState(initialForm)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (key, value) => setForm(prev => ({ ...prev, [key]: value }))

  const handleSubmit = async () => {
    setLoading(true); setError(''); setResult(null)
    try {
      const payload = {
        ...form,
        amount: parseFloat(form.amount) || 0,
        location_variance: parseFloat(form.location_variance) || 0,
        velocity_1h: parseInt(form.velocity_1h) || 0,
        velocity_24h: parseInt(form.velocity_24h) || 0,
        avg_amount_7d: parseFloat(form.avg_amount_7d) || 0,
        failed_attempts: parseInt(form.failed_attempts) || 0,
        hour: parseInt(form.hour), day_of_week: parseInt(form.day_of_week),
      }
      const res = await predictTransaction(payload)
      setResult(res)
    } catch (e) { setError('Failed to connect to backend. Make sure the server is running.') }
    finally { setLoading(false) }
  }

  const dc = result ? decisionConfig[result.decision] : null

  return (
    <div style={{ padding: '32px 36px', maxWidth: '1200px' }}>
      <div className="animate-fadeInUp" style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(77,240,197,0.5)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px', textTransform: 'uppercase' }}>Fraud Analyzer</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: 800, color: '#EEF2FF', letterSpacing: '-0.035em', lineHeight: 1 }}>Transaction Risk Analyzer</h1>
        <p style={{ color: 'rgba(238,242,255,0.4)', fontSize: '14px', marginTop: '6px' }}>Submit transaction details for instant ML-powered fraud risk assessment</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Input form */}
        <div className="card-glow animate-fadeInUp" style={{ animationDelay: '80ms', padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '24px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: 'rgba(77,240,197,0.1)', border: '1px solid rgba(77,240,197,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Search size={15} color="#4DF0C5" />
            </div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 700, color: '#EEF2FF' }}>Transaction Details</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            {[
              { key: 'amount',         label: 'Amount ($)',              placeholder: '250.00' },
              { key: 'avg_amount_7d',  label: 'Avg Amount (7 days)',     placeholder: '120.00' },
              { key: 'velocity_1h',    label: 'Transactions (last 1hr)', placeholder: '1' },
              { key: 'velocity_24h',   label: 'Transactions (last 24hr)', placeholder: '5' },
              { key: 'location_variance', label: 'Location Variance',   placeholder: '0.5' },
              { key: 'failed_attempts',label: 'Failed Attempts',         placeholder: '0' },
            ].map(f => (
              <div key={f.key}>
                <Label>{f.label}</Label>
                <input type="number" className="input-field" placeholder={f.placeholder} value={form[f.key]} onChange={e => handleChange(f.key, e.target.value)} />
              </div>
            ))}

            <div>
              <Label>Hour of Day</Label>
              <select className="input-field" value={form.hour} onChange={e => handleChange('hour', e.target.value)}>
                {Array.from({ length: 24 }, (_, i) => <option key={i} value={i}>{i}:00 {i < 12 ? 'AM' : 'PM'}</option>)}
              </select>
            </div>

            <div>
              <Label>Merchant Category</Label>
              <select className="input-field" value={form.merchant_category} onChange={e => handleChange('merchant_category', e.target.value)}>
                {['grocery', 'electronics', 'restaurant', 'travel', 'gas', 'online', 'atm', 'other'].map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <Label>Card Type</Label>
              <select className="input-field" value={form.card_type} onChange={e => handleChange('card_type', e.target.value)}>
                <option value="credit">Credit</option>
                <option value="debit">Debit</option>
                <option value="prepaid">Prepaid</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px', marginTop: '20px', padding: '14px 16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            {[{ key: 'new_device', label: 'New Device' }, { key: 'international', label: 'International' }].map(t => (
              <label key={t.key} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flex: 1 }}>
                <Toggle value={form[t.key]} onChange={() => handleChange(t.key, !form[t.key])} />
                <span style={{ fontSize: '13px', color: 'rgba(238,242,255,0.65)', fontWeight: 500 }}>{t.label}</span>
              </label>
            ))}
          </div>

          <button onClick={handleSubmit} disabled={loading || !form.amount} className="btn-primary"
            style={{ marginTop: '20px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            {loading ? (
              <><div style={{ width: '16px', height: '16px', border: '2px solid rgba(3,3,16,0.3)', borderTopColor: '#030310', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Analyzing...</>
            ) : (
              <><Zap size={15} /> Analyze Transaction</>
            )}
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>

          {error && (
            <div style={{ marginTop: '14px', padding: '12px 16px', background: 'rgba(255,87,87,0.08)', border: '1px solid rgba(255,87,87,0.2)', borderRadius: '11px', color: '#FF5757', fontSize: '13px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <Info size={14} style={{ marginTop: '1px', flexShrink: 0 }} />
              {error}
            </div>
          )}
        </div>

        {/* Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {result && dc ? (
            <>
              <div className="animate-fadeInScale" style={{
                padding: '28px', background: dc.bg,
                border: `1px solid ${dc.border}`, borderRadius: '20px',
                backdropFilter: 'blur(28px)',
                boxShadow: `0 8px 40px rgba(0,0,0,0.4), 0 0 60px ${dc.glow}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: `${dc.color}18`, border: `1px solid ${dc.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 24px ${dc.glow}` }}>
                    {React.createElement(dc.icon, { size: 24, color: dc.color })}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '20px', fontWeight: 800, color: dc.color, letterSpacing: '-0.02em' }}>{dc.label}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(238,242,255,0.35)', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{new Date(result.timestamp).toLocaleString()}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
                  {[
                    { label: 'Risk Score', value: result.risk_score, sub: 'out of 100' },
                    { label: 'Fraud Probability', value: `${result.fraud_probability}%`, sub: 'confidence level' },
                  ].map(m => (
                    <div key={m.label} style={{ padding: '16px 18px', background: 'rgba(5,5,12,0.5)', borderRadius: '13px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ fontSize: '10px', color: 'rgba(238,242,255,0.32)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.09em', fontFamily: 'JetBrains Mono, monospace' }}>{m.label}</div>
                      <div className="animate-numberPop" style={{ fontFamily: 'Syne, sans-serif', fontSize: '38px', fontWeight: 800, color: dc.color, letterSpacing: '-0.04em', lineHeight: 1 }}>{m.value}</div>
                      <div style={{ fontSize: '11px', color: 'rgba(238,242,255,0.28)', marginTop: '4px' }}>{m.sub}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(238,242,255,0.45)', marginBottom: '8px' }}>
                    <span>Risk Level</span>
                    <span style={{ fontWeight: 700, color: dc.color }}>{result.risk_level}</span>
                  </div>
                  <div className="risk-bar" style={{ height: '7px' }}>
                    <div className="risk-bar-fill" style={{
                      width: `${result.risk_score}%`,
                      background: result.risk_score > 70 ? 'linear-gradient(90deg, #FF5757, #FF3333)' :
                        result.risk_score > 35 ? 'linear-gradient(90deg, #FFAA00, #FF8800)' :
                          'linear-gradient(90deg, #4DF0C5, #00A888)',
                    }} />
                  </div>
                </div>
              </div>

              {/* Feature importance */}
              <div className="card-glow animate-fadeInUp" style={{ animationDelay: '120ms', padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                  <Sparkles size={15} color="#B47EFF" />
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '14px', fontWeight: 700, color: '#EEF2FF' }}>Top Risk Factors</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {result.feature_importance?.map((f, i) => (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                        <span style={{ color: 'rgba(238,242,255,0.65)', fontWeight: 500, textTransform: 'capitalize' }}>{f.feature.replace(/_/g, ' ')}</span>
                        <span style={{ color: i === 0 ? '#FF5757' : i === 1 ? '#FFAA00' : '#4DF0C5', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>{f.importance.toFixed(1)}%</span>
                      </div>
                      <div className="risk-bar">
                        <div className="risk-bar-fill" style={{
                          width: `${f.importance}%`,
                          background: i === 0 ? 'linear-gradient(90deg, #FF5757, #FF3333)' :
                            i === 1 ? 'linear-gradient(90deg, #FFAA00, #FF7700)' :
                              'linear-gradient(90deg, #4DF0C5, #00A888)',
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: '60px 40px', textAlign: 'center', minHeight: '300px',
              background: 'rgba(14,14,28,0.6)', border: '1px dashed rgba(77,240,197,0.1)', borderRadius: '20px',
            }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '18px', marginBottom: '20px',
                background: 'rgba(77,240,197,0.06)', border: '1px solid rgba(77,240,197,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Search size={28} color="rgba(77,240,197,0.35)" />
              </div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '17px', fontWeight: 700, color: 'rgba(238,242,255,0.4)', marginBottom: '8px' }}>No Analysis Yet</div>
              <div style={{ fontSize: '13px', color: 'rgba(238,242,255,0.22)', lineHeight: 1.6, maxWidth: '260px' }}>Fill in transaction details and click Analyze to get an instant fraud risk assessment</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
