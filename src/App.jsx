import React, { useState, useEffect, useCallback, useReducer, useRef } from 'react';
import { LayoutDashboard, Receipt, Bot, PiggyBank, TrendingUp, BarChart3, Lock, Unlock, X, ChevronRight } from 'lucide-react';
import { INITIAL_TRANSACTIONS, GURU_TIPS } from './data';
import { detectProvider, AI_PROVIDERS } from './helpers';
import Dashboard from './tabs/Dashboard';
import ExpenseTracker from './tabs/ExpenseTracker';
import FinancialAdvisor from './tabs/FinancialAdvisor';
import BudgetPlanner from './tabs/BudgetPlanner';
import InvestmentGuide from './tabs/InvestmentGuide';
import Reports from './tabs/Reports';

// ============================================
// TRANSACTION REDUCER
// ============================================
function txnReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [{ ...action.payload, id: Date.now(), status: 'completed' }, ...state];
    default:
      return state;
  }
}

// ============================================
// TOAST COMPONENT
// ============================================
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);
  const bg = type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(0,212,168,0.15)';
  const border = type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(0,212,168,0.3)';
  const color = type === 'error' ? '#ef4444' : '#00d4a8';
  return (
    <div className="toast" style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, padding: '14px 20px', color, display: 'flex', alignItems: 'center', gap: 10, minWidth: 300, backdropFilter: 'blur(12px)' }}>
      <span style={{ fontSize: 14, flex: 1 }}>{message}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color, cursor: 'pointer', padding: 4 }}><X size={16} /></button>
    </div>
  );
}

// ============================================
// API KEY MODAL
// ============================================
function ApiKeyModal({ onSubmit }) {
  const [key, setKey] = useState('');
  const [provider, setProvider] = useState('gemini');
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  // Auto-detect provider when key changes
  useEffect(() => {
    if (key.trim()) setProvider(detectProvider(key));
  }, [key]);

  const activeP = AI_PROVIDERS.find(p => p.id === provider);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
      {show && (
        <div className="vault-modal" style={{ background: 'rgba(17,24,39,0.95)', border: '1px solid rgba(0,212,168,0.15)', borderRadius: 24, padding: '48px 40px', maxWidth: 520, width: '100%', textAlign: 'center' }}>
          <div className="lock-icon" style={{ marginBottom: 24, display: 'inline-flex' }}>
            <Lock size={32} color="#00d4a8" />
          </div>
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 24, marginBottom: 8, color: '#f1f5f9' }}>Unlock AI Features</h2>
          <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
            Choose your AI provider and enter your API key to unlock financial advice, SMS parsing, and smart reports.
          </p>

          {/* Provider Selector Buttons */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, justifyContent: 'center' }}>
            {AI_PROVIDERS.map(p => (
              <button
                key={p.id}
                onClick={() => setProvider(p.id)}
                style={{
                  padding: '10px 16px', borderRadius: 12,
                  border: `1px solid ${provider === p.id ? p.color + '60' : 'rgba(255,255,255,0.06)'}`,
                  background: provider === p.id ? p.color + '15' : 'rgba(255,255,255,0.03)',
                  color: provider === p.id ? p.color : '#94a3b8', cursor: 'pointer',
                  fontSize: 13, fontWeight: 500, transition: 'all 0.2s ease', fontFamily: 'Inter, sans-serif',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                <span>{p.icon}</span> {p.label}
              </button>
            ))}
          </div>

          {/* Key Input */}
          <input
            type="password"
            className="input-field"
            placeholder={provider === 'gemini' ? 'AIza...' : provider === 'anthropic' ? 'sk-ant-...' : 'sk-...'}
            value={key}
            onChange={e => setKey(e.target.value)}
            style={{ marginBottom: 8, textAlign: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: 13 }}
          />

          {/* Active provider info */}
          {activeP && (
            <p style={{ fontSize: 12, marginBottom: 8, color: activeP.color, fontWeight: 500 }}>
              {activeP.icon} {activeP.label} — Model: {activeP.model}
            </p>
          )}

          <p style={{ color: '#64748b', fontSize: 11, marginBottom: 6 }}>Key is stored in memory only — never persisted.</p>
          <p style={{ color: '#64748b', fontSize: 11, marginBottom: 20 }}>
            {provider === 'gemini' && '💡 Get a free Gemini key at aistudio.google.com'}
            {provider === 'openai' && '💡 Get an OpenAI key at platform.openai.com/api-keys'}
            {provider === 'anthropic' && '💡 Get a Claude key at console.anthropic.com'}
          </p>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn-secondary" style={{ flex: 1 }} onClick={() => onSubmit('', 'gemini')}>
              Skip for Now
            </button>
            <button className="btn-primary" style={{ flex: 1 }} onClick={() => onSubmit(key, provider)} disabled={!key.trim()}>
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Unlock size={16} /> Unlock</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================
// ANIMATED COUNTER
// ============================================
export function AnimatedCounter({ value, prefix = '', suffix = '', duration = 1200, formatFn }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let start = 0;
    const end = typeof value === 'number' ? value : parseFloat(value) || 0;
    const startTime = performance.now();
    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);
      setDisplay(current);
      if (progress < 1) ref.current = requestAnimationFrame(animate);
    }
    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [value, duration]);
  const formatted = formatFn ? formatFn(display) : display;
  return <span>{prefix}{formatted}{suffix}</span>;
}

// ============================================
// CIRCULAR GAUGE
// ============================================
export function CircularGauge({ value, max = 100, size = 100, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / max, 1);
  const offset = circumference * (1 - progress);
  const color = value >= 80 ? '#00d4a8' : value >= 60 ? '#f59e0b' : '#ef4444';
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} fill="none" />
      <circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={strokeWidth} fill="none"
        strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="gauge-circle" />
    </svg>
  );
}

// ============================================
// SIDEBAR TABS
// ============================================
const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'expenses', label: 'Expense Tracker', icon: Receipt },
  { id: 'advisor', label: 'AI Advisor', icon: Bot },
  { id: 'budget', label: 'Budget Planner', icon: PiggyBank },
  { id: 'invest', label: 'Investment Guide', icon: TrendingUp },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

// ============================================
// MAIN APP
// ============================================
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [apiKey, setApiKey] = useState(null); // null = show modal
  const [aiProvider, setAiProvider] = useState('gemini');
  const [transactions, dispatch] = useReducer(txnReducer, INITIAL_TRANSACTIONS);
  const [toast, setToast] = useState(null);
  const [guruTip] = useState(() => GURU_TIPS[Math.floor(Math.random() * GURU_TIPS.length)]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const addTransaction = useCallback((txn) => {
    dispatch({ type: 'ADD', payload: txn });
    showToast(`Transaction added: ${txn.merchant} — ₹${txn.amount}`);
  }, [showToast]);

  // Render active tab
  const renderTab = () => {
    const props = { transactions, addTransaction, apiKey, aiProvider, showToast, guruTip };
    switch (activeTab) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'expenses': return <ExpenseTracker {...props} />;
      case 'advisor': return <FinancialAdvisor {...props} />;
      case 'budget': return <BudgetPlanner {...props} />;
      case 'invest': return <InvestmentGuide {...props} />;
      case 'reports': return <Reports {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  return (
    <div className="grain-overlay" style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #0a0f1e 0%, #111827 50%, #0a0f1e 100%)' }}>
      {/* API Key Modal */}
      {apiKey === null && <ApiKeyModal onSubmit={(k, p) => { setApiKey(k); setAiProvider(p || 'gemini'); }} />}

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Sidebar */}
      <nav className="sidebar" style={{ position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 100, display: 'flex', flexDirection: 'column', paddingTop: 20 }}>
        {/* Logo */}
        <div style={{ padding: '8px 16px 24px', display: 'flex', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #00d4a8, #00b894)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"DM Serif Display", serif', fontSize: 18, color: '#0a0f1e', fontWeight: 700, flexShrink: 0 }}>
            T
          </div>
          <span className="sidebar-label" style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, color: '#f1f5f9', letterSpacing: 0.5 }}>Finance Tracker</span>
        </div>

        {/* Nav Items */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.id}
                className={`sidebar-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={20} style={{ flexShrink: 0 }} />
                <span className="sidebar-label" style={{ fontSize: 13, fontWeight: 500 }}>{tab.label}</span>
              </div>
            );
          })}
        </div>

        {/* API Status */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: apiKey ? (AI_PROVIDERS.find(p => p.id === aiProvider)?.color || '#00d4a8') : '#64748b', animation: apiKey ? 'pulse-dot 2s infinite' : 'none', flexShrink: 0 }} />
            <span className="sidebar-label" style={{ fontSize: 11, color: apiKey ? (AI_PROVIDERS.find(p => p.id === aiProvider)?.color || '#00d4a8') : '#64748b' }}>
              {apiKey ? `${AI_PROVIDERS.find(p => p.id === aiProvider)?.icon || ''} Active` : 'AI Locked'}
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ marginLeft: 64, flex: 1, minHeight: '100vh', padding: '24px 32px' }}>
        {renderTab()}
      </main>
    </div>
  );
}
