import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Sparkles, Target } from 'lucide-react';
import { CATEGORIES, CATEGORY_COLORS, BUDGET_SYSTEM_PROMPT } from '../data';
import { formatINR, getCurrentMonthTxns, groupByCategory, callAI } from '../helpers';

const DEFAULT_BUDGETS = {
  Food: 10000, Transport: 4000, Housing: 20000, Entertainment: 4000,
  Healthcare: 3000, Shopping: 5000, Utilities: 3000, Investment: 10000, Other: 2000,
};

export default function BudgetPlanner({ transactions, apiKey, aiProvider, showToast }) {
  const [income, setIncome] = useState(75000);
  const [budgets, setBudgets] = useState(DEFAULT_BUDGETS);
  const [aiAdvice, setAiAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const currentTxns = getCurrentMonthTxns(transactions);
  const actualByCategory = {};
  currentTxns.forEach(t => { actualByCategory[t.category] = (actualByCategory[t.category] || 0) + t.amount; });

  const needs = Math.round(income * 0.5);
  const wants = Math.round(income * 0.3);
  const savings = Math.round(income * 0.2);

  const needsCats = ['Food', 'Housing', 'Utilities', 'Healthcare', 'Transport'];
  const wantsCats = ['Entertainment', 'Shopping', 'Other'];
  const savingsCats = ['Investment'];

  const actualNeeds = needsCats.reduce((s, c) => s + (actualByCategory[c] || 0), 0);
  const actualWants = wantsCats.reduce((s, c) => s + (actualByCategory[c] || 0), 0);
  const actualSavings = savingsCats.reduce((s, c) => s + (actualByCategory[c] || 0), 0);

  const splitData = [
    { name: 'Needs (50%)', recommended: needs, actual: actualNeeds },
    { name: 'Wants (30%)', recommended: wants, actual: actualWants },
    { name: 'Savings (20%)', recommended: savings, actual: actualSavings },
  ];

  const getAiAdvice = async () => {
    if (!apiKey) { showToast('Set API key first', 'error'); return; }
    setLoading(true);
    const summary = CATEGORIES.map(c => `${c}: Budget ₹${budgets[c]}, Spent ₹${actualByCategory[c] || 0}`).join('\n');
    const prompt = `Monthly Income: ₹${income}\n50/30/20 Split — Needs: ₹${actualNeeds}/${needs}, Wants: ₹${actualWants}/${wants}, Savings: ₹${actualSavings}/${savings}\n\nCategory breakdown:\n${summary}`;
    try {
      const result = await callAI(apiKey, BUDGET_SYSTEM_PROMPT, [{ role: 'user', content: prompt }], 1200, aiProvider);
      setAiAdvice(result);
    } catch (e) { showToast(`Error: ${e.message}`, 'error'); }
    setLoading(false);
  };

  const renderProgressBar = (cat) => {
    const budget = budgets[cat] || 1;
    const actual = actualByCategory[cat] || 0;
    const pct = Math.round((actual / budget) * 100);
    const color = pct < 80 ? '#00d4a8' : pct <= 100 ? '#f59e0b' : '#ef4444';
    return (
      <div key={cat} className="glass-card" style={{ padding: 16, marginBottom: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className={`badge badge-${cat.toLowerCase()}`}>{cat}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12, color: '#94a3b8' }}>
              {formatINR(actual)} / {formatINR(budget)}
            </span>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 13, fontWeight: 700, color, minWidth: 40, textAlign: 'right' }}>{pct}%</span>
          </div>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${Math.min(pct, 100)}%`, background: color }} />
        </div>
        <div style={{ marginTop: 8 }}>
          <input
            type="number"
            className="input-field"
            value={budgets[cat]}
            onChange={e => setBudgets({ ...budgets, [cat]: parseInt(e.target.value) || 0 })}
            style={{ padding: '6px 10px', fontSize: 12, fontFamily: '"JetBrains Mono", monospace' }}
          />
        </div>
      </div>
    );
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 className="animate-fade-in-up" style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, marginBottom: 4 }}>Budget Planner</h1>
        <p className="animate-fade-in-up stagger-1" style={{ color: '#94a3b8', fontSize: 14 }}>50/30/20 Rule — adapted for India</p>
      </div>

      {/* Income Input */}
      <div className="glass-card animate-fade-in-up stagger-2" style={{ padding: 24, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Monthly Take-Home Income (₹)</label>
          <input type="number" className="input-field" value={income} onChange={e => setIncome(parseInt(e.target.value) || 0)}
            style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 20, fontWeight: 700, maxWidth: 280 }} />
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[['50% Needs', needs, '#3b82f6'], ['30% Wants', wants, '#a855f7'], ['20% Save', savings, '#00d4a8']].map(([label, val, color]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>{label}</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 16, fontWeight: 700, color }}>{formatINR(val)}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Bar Chart */}
        <div className="glass-card animate-fade-in-up stagger-3" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18, marginBottom: 20 }}>Actual vs Recommended</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={splitData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Legend />
              <Bar dataKey="recommended" fill="#00d4a8" radius={[6, 6, 0, 0]} name="Recommended" />
              <Bar dataKey="actual" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Actual" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Budget Goals */}
        <div className="animate-fade-in-up stagger-4" style={{ maxHeight: 420, overflowY: 'auto', paddingRight: 8 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18, marginBottom: 16 }}>Category Budgets</h3>
          {CATEGORIES.map(cat => renderProgressBar(cat))}
        </div>
      </div>

      {/* AI Advice */}
      <div className="glass-card animate-fade-in-up stagger-5" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18 }}>AI Budget Advice</h3>
          <button className="btn-gold" onClick={getAiAdvice} disabled={loading}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2, borderTopColor: '#0a0f1e' }} /> Analysing...</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={16} /> Get AI Budget Advice</span>
            )}
          </button>
        </div>
        {aiAdvice && (
          <div style={{ padding: 20, background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.12)', borderRadius: 12, lineHeight: 1.8, fontSize: 14, color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
            {aiAdvice}
          </div>
        )}
      </div>
    </div>
  );
}
