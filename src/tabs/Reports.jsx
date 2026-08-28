import React, { useState, useMemo } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { FileText, Sparkles, Calendar } from 'lucide-react';
import { CATEGORIES, CATEGORY_COLORS, REPORT_SYSTEM_PROMPT } from '../data';
import {
  formatINR, sumAmounts, groupByCategory, groupByPaymentMode,
  topMerchants, dailySpendTrend, weeklyCategorySpend, callAI
} from '../helpers';

const MODE_COLORS = { UPI: '#00d4a8', Card: '#3b82f6', Cash: '#f59e0b', NetBanking: '#a855f7' };

export default function Reports({ transactions, apiKey, aiProvider, showToast }) {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [aiReport, setAiReport] = useState('');
  const [loading, setLoading] = useState(false);

  const monthTxns = useMemo(() => {
    const [y, m] = selectedMonth.split('-').map(Number);
    return transactions.filter(t => {
      const d = new Date(t.date);
      return d.getFullYear() === y && d.getMonth() === m - 1;
    });
  }, [transactions, selectedMonth]);

  const totalSpent = sumAmounts(monthTxns);
  const avgDaily = monthTxns.length > 0 ? Math.round(totalSpent / 30) : 0;
  const largest = monthTxns.length > 0 ? Math.max(...monthTxns.map(t => t.amount)) : 0;
  const catData = groupByCategory(monthTxns);
  const mostUsedCat = catData.length > 0 ? [...catData].sort((a, b) => b.value - a.value)[0].name : 'N/A';
  const modeData = groupByPaymentMode(monthTxns);
  const topMerch = topMerchants(monthTxns, 5);
  const dailyData = dailySpendTrend(monthTxns);
  const weeklyData = weeklyCategorySpend(monthTxns);

  const months = useMemo(() => {
    const set = new Set();
    transactions.forEach(t => {
      const d = new Date(t.date);
      set.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    });
    return Array.from(set).sort().reverse();
  }, [transactions]);

  const generateReport = async () => {
    if (!apiKey) { showToast('Set API key first', 'error'); return; }
    setLoading(true);
    const summary = `Total Spent: ₹${totalSpent}\nAvg Daily: ₹${avgDaily}\nLargest: ₹${largest}\nTop Category: ${mostUsedCat}\n\nCategory Breakdown:\n${catData.map(c => `${c.name}: ₹${c.value}`).join('\n')}\n\nPayment Modes:\n${modeData.map(m => `${m.name}: ₹${m.value}`).join('\n')}\n\nTop Merchants:\n${topMerch.map(m => `${m.name}: ₹${m.amount}`).join('\n')}`;
    try {
      const result = await callAI(apiKey, REPORT_SYSTEM_PROMPT, [{ role: 'user', content: summary }], 1200, aiProvider);
      setAiReport(result);
    } catch (e) { showToast(`Error: ${e.message}`, 'error'); }
    setLoading(false);
  };

  const kpis = [
    { label: 'Total Spent', value: formatINR(totalSpent), color: '#ef4444' },
    { label: 'Avg Daily', value: formatINR(avgDaily), color: '#3b82f6' },
    { label: 'Largest Expense', value: formatINR(largest), color: '#f59e0b' },
    { label: 'Top Category', value: mostUsedCat, color: CATEGORY_COLORS[mostUsedCat] || '#94a3b8' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 className="animate-fade-in-up" style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, marginBottom: 4 }}>Reports & Analytics</h1>
          <p className="animate-fade-in-up stagger-1" style={{ color: '#94a3b8', fontSize: 14 }}>Deep insights into your spending</p>
        </div>
        <div className="animate-fade-in-up stagger-1" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calendar size={16} color="#94a3b8" />
          <select className="input-field" style={{ width: 160 }} value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
            {months.map(m => (
              <option key={m} value={m}>{new Date(m + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {kpis.map((kpi, i) => (
          <div key={kpi.label} className={`glass-card hover-glow animate-fade-in-up stagger-${i + 2}`} style={{ padding: 20 }}>
            <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>{kpi.label}</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 20, fontWeight: 700, color: kpi.color }}>{kpi.value}</div>
          </div>
        ))}
      </div>

      {/* 2x2 Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        {/* Stacked Bar: Weekly Category */}
        <div className="glass-card animate-fade-in-up stagger-6" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, marginBottom: 16 }}>Weekly Category Spend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} />
              {CATEGORIES.filter(c => c !== 'Other').map(cat => (
                <Bar key={cat} dataKey={cat} stackId="a" fill={CATEGORY_COLORS[cat]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line: Daily Trend */}
        <div className="glass-card animate-fade-in-up stagger-7" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, marginBottom: 16 }}>Daily Spend Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Line type="monotone" dataKey="amount" stroke="#00d4a8" strokeWidth={2} dot={{ fill: '#00d4a8', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie: Payment Mode */}
        <div className="glass-card animate-fade-in-up stagger-8" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, marginBottom: 16 }}>Payment Mode Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={modeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {modeData.map((entry, i) => (
                  <Cell key={i} fill={MODE_COLORS[entry.name] || '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatINR(v)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar: Top Merchants */}
        <div className="glass-card animate-fade-in-up stagger-8" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, marginBottom: 16 }}>Top 5 Merchants</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={topMerch} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Bar dataKey="amount" fill="#f59e0b" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Report */}
      <div className="glass-card animate-fade-in-up" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <FileText size={20} color="#00d4a8" />
            <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18 }}>AI Financial Report</h3>
          </div>
          <button className="btn-primary" onClick={generateReport} disabled={loading}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2, borderTopColor: '#0a0f1e' }} /> Generating...</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={16} /> Generate AI Report</span>
            )}
          </button>
        </div>
        {aiReport && (
          <div style={{ padding: 24, background: 'rgba(0,212,168,0.04)', border: '1px solid rgba(0,212,168,0.1)', borderRadius: 12, lineHeight: 1.8, fontSize: 14, color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
            {aiReport}
          </div>
        )}
        {!aiReport && !loading && (
          <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
            <FileText size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p style={{ fontSize: 14 }}>Click "Generate AI Report" to get a personalised financial health analysis</p>
          </div>
        )}
      </div>
    </div>
  );
}
