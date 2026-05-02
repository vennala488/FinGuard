import React, { useState } from 'react'
import { Shield, Bell, Database, Save, CheckCircle, Sliders, ChevronRight } from 'lucide-react'

const Toggle = ({ value, onChange }) => (
  <div onClick={onChange} style={{
    width: '42px', height: '24px', borderRadius: '12px',
    background: value ? 'linear-gradient(135deg, #4DF0C5, #00A888)' : 'rgba(255,255,255,0.08)',
    border: `1px solid ${value ? 'rgba(77,240,197,0.45)' : 'rgba(255,255,255,0.1)'}`,
    position: 'relative', cursor: 'pointer', transition: 'all 0.25s', flexShrink: 0,
    boxShadow: value ? '0 0 16px rgba(77,240,197,0.3)' : 'none',
  }}>
    <div style={{
      width: '18px', height: '18px', borderRadius: '50%', background: 'white',
      position: 'absolute', top: '2px', left: value ? '21px' : '2px',
      transition: 'left 0.25s cubic-bezier(0.34,1.56,0.64,1)',
      boxShadow: '0 1px 4px rgba(0,0,0,0.35)',
    }} />
  </div>
)

const Section = ({ icon: Icon, title, iconColor = '#4DF0C5', children, delay = 0 }) => (
  <div className="card-glow animate-fadeInUp" style={{ animationDelay: `${delay}ms`, padding: '24px', marginBottom: '16px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(77,240,197,0.07)' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: `${iconColor}14`, border: `1px solid ${iconColor}28`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={15} color={iconColor} />
      </div>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700, color: '#EEF2FF' }}>{title}</h3>
    </div>
    {children}
  </div>
)

const Row = ({ label, desc, children, last }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: '20px', padding: '13px 0',
    borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.04)',
  }}>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(238,242,255,0.78)', marginBottom: '2px' }}>{label}</div>
      {desc && <div style={{ fontSize: '11px', color: 'rgba(238,242,255,0.3)', lineHeight: 1.4 }}>{desc}</div>}
    </div>
    {children}
  </div>
)

export default function Settings() {
  const [saved, setSaved] = useState(false)
  const [config, setConfig] = useState({
    blockThreshold: 70, flagThreshold: 35,
    autoBlock: true, emailAlerts: true, smsAlerts: false,
    realtimeMode: true, retentionDays: 90, smoteEnabled: true,
    modelAlgo: 'random_forest',
  })

  const set = (field, value) => setConfig(p => ({ ...p, [field]: value }))
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }

  return (
    <div style={{ padding: '32px 36px', maxWidth: '900px' }}>
      {/* Header */}
      <div className="animate-fadeInUp" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(77,240,197,0.5)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px', textTransform: 'uppercase' }}>Configuration</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: 800, color: '#EEF2FF', letterSpacing: '-0.035em', lineHeight: 1 }}>System Settings</h1>
          <p style={{ color: 'rgba(238,242,255,0.4)', fontSize: '14px', marginTop: '6px' }}>Configure detection thresholds and model parameters</p>
        </div>
        <button onClick={handleSave} style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: saved ? 'rgba(77,240,197,0.1)' : 'linear-gradient(135deg, #4DF0C5 0%, #00A888 100%)',
          color: saved ? '#4DF0C5' : '#030310',
          border: saved ? '1px solid rgba(77,240,197,0.35)' : 'none',
          borderRadius: '12px', padding: '11px 24px', cursor: 'pointer',
          fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 700,
          boxShadow: saved ? '0 0 20px rgba(77,240,197,0.18)' : '0 4px 20px rgba(77,240,197,0.35)',
          transition: 'all 0.3s',
        }}>
          {saved ? <CheckCircle size={14} /> : <Save size={14} />}
          {saved ? 'Changes Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* Detection section */}
      <Section icon={Shield} title="Detection Thresholds" delay={60}>
        <Row label="Block Threshold" desc="Transactions above this risk score are automatically blocked">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <input type="range" min={50} max={95} value={config.blockThreshold}
                onChange={e => set('blockThreshold', Number(e.target.value))}
                style={{ width: '140px', accentColor: '#FF5757', cursor: 'pointer' }} />
            </div>
            <div style={{ padding: '4px 12px', background: 'rgba(255,87,87,0.1)', border: '1px solid rgba(255,87,87,0.2)', borderRadius: '8px', minWidth: '44px', textAlign: 'center' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 700, color: '#FF5757' }}>{config.blockThreshold}</span>
            </div>
          </div>
        </Row>
        <Row label="Flag Threshold" desc="Transactions above this score are flagged for manual review">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input type="range" min={10} max={60} value={config.flagThreshold}
              onChange={e => set('flagThreshold', Number(e.target.value))}
              style={{ width: '140px', accentColor: '#FFAA00', cursor: 'pointer' }} />
            <div style={{ padding: '4px 12px', background: 'rgba(255,170,0,0.1)', border: '1px solid rgba(255,170,0,0.2)', borderRadius: '8px', minWidth: '44px', textAlign: 'center' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 700, color: '#FFAA00' }}>{config.flagThreshold}</span>
            </div>
          </div>
        </Row>
        <Row label="Auto Block High Risk" desc="Automatically block transactions exceeding block threshold" last>
          <Toggle value={config.autoBlock} onChange={() => set('autoBlock', !config.autoBlock)} />
        </Row>
      </Section>

      {/* ML section */}
      <Section icon={Database} title="ML Model Configuration" iconColor="#60ABFF" delay={120}>
        <Row label="Algorithm" desc="Machine learning algorithm used for fraud detection">
          <select className="input-field" value={config.modelAlgo} onChange={e => set('modelAlgo', e.target.value)} style={{ width: '190px' }}>
            <option value="random_forest">Random Forest</option>
            <option value="xgboost">XGBoost</option>
            <option value="logistic">Logistic Regression</option>
            <option value="ensemble">Ensemble (All)</option>
          </select>
        </Row>
        <Row label="SMOTE Oversampling" desc="Use SMOTE to handle imbalanced fraud datasets">
          <Toggle value={config.smoteEnabled} onChange={() => set('smoteEnabled', !config.smoteEnabled)} />
        </Row>
        <Row label="Real-Time Mode" desc="Score every transaction as it arrives in the stream">
          <Toggle value={config.realtimeMode} onChange={() => set('realtimeMode', !config.realtimeMode)} />
        </Row>
        <Row label="Data Retention" desc="Number of days to keep transaction records" last>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="number" className="input-field" value={config.retentionDays} onChange={e => set('retentionDays', Number(e.target.value))} style={{ width: '88px' }} />
            <span style={{ color: 'rgba(238,242,255,0.35)', fontSize: '12px', whiteSpace: 'nowrap' }}>days</span>
          </div>
        </Row>
      </Section>

      {/* Notifications section */}
      <Section icon={Bell} title="Notifications" iconColor="#B47EFF" delay={180}>
        <Row label="Email Alerts" desc="Send email notifications for HIGH severity alerts">
          <Toggle value={config.emailAlerts} onChange={() => set('emailAlerts', !config.emailAlerts)} />
        </Row>
        <Row label="SMS Alerts" desc="Send SMS for critical transaction blocks" last>
          <Toggle value={config.smsAlerts} onChange={() => set('smsAlerts', !config.smsAlerts)} />
        </Row>
      </Section>
    </div>
  )
}
