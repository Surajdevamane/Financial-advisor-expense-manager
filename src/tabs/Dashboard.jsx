import React from 'react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Target, Heart } from 'lucide-react';
import { AnimatedCounter, CircularGauge } from '../App';
import { MONTHLY_TREND, CATEGORY_COLORS } from '../data';
import { formatINR, getCurrentMonthTxns, sumAmounts, groupByCategory, formatDate } from '../helpers';

export default function Dashboard({ transactions, guruTip }) {
  const currentTxns = getCurrentMonthTxns(transactions);
  const totalSpend = sumAmounts(currentTxns);
  const income = 75000; // assumed
  const savingsRate = Math.round(((income - totalSpend) / income) * 100);
  const budgetUtil = Math.round((totalSpend / income) * 100);
  const healthScore = Math.max(0, Math.min(100, Math.round(savingsRate * 1.5 + 20)));
  const categoryData = groupByCategory(currentTxns);
  const recentTxns = transactions.slice(0, 8);

  const kpis = [
    { label: 'Monthly Spend', value: totalSpend, icon: TrendingDown, color: '#ef4444', format: formatINR },
    { label: 'Savings Rate', value: savingsRate, icon: TrendingUp, color: '#00d4a8', suffix: '%' },
    { label: 'Budget Used', value: budgetUtil, icon: Target, color: '#f59e0b', suffix: '%' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 className="animate-fade-in-up" style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, marginBottom: 4 }}>Dashboard</h1>
        <p className="animate-fade-in-up stagger-1" style={{ color: '#94a3b8', fontSize: 14 }}>Your financial overview at a glance</p>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className={`glass-card hover-glow animate-fade-in-up stagger-${i + 1}`} style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ color: '#94a3b8', fontSize: 13, fontWeight: 500 }}>{kpi.label}</span>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${kpi.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={kpi.color} />
                </div>
              </div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 26, fontWeight: 700, color: kpi.color }}>
                <AnimatedCounter value={kpi.value} formatFn={kpi.format} suffix={kpi.suffix || ''} />
              </div>
            </div>
          );
        })}
        {/* Health Score */}
        <div className="glass-card hover-glow animate-fade-in-up stagger-4" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ position: 'relative' }}>
            <CircularGauge value={healthScore} size={80} strokeWidth={7} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 18, fontWeight: 700, color: healthScore >= 80 ? '#00d4a8' : healthScore >= 60 ? '#f59e0b' : '#ef4444' }}>
                <AnimatedCounter value={healthScore} />
              </span>
            </div>
          </div>
          <div>
            <span style={{ color: '#94a3b8', fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 4 }}>Health Score</span>
            <span style={{ fontSize: 12, color: healthScore >= 80 ? '#00d4a8' : healthScore >= 60 ? '#f59e0b' : '#ef4444' }}>
              {healthScore >= 80 ? 'Excellent' : healthScore >= 60 ? 'Good' : 'Needs Work'}
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 24 }}>
        {/* Area Chart */}
        <div className="glass-card animate-fade-in-up stagger-5" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18, marginBottom: 20 }}>6-Month Spending Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={MONTHLY_TREND}>
              <defs>
                <linearGradient id="gFood" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient>
                <linearGradient id="gHousing" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/><stop offset="95%" stopColor="#a855f7" stopOpacity={0}/></linearGradient>
                <linearGradient id="gInvest" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00d4a8" stopOpacity={0.3}/><stop offset="95%" stopColor="#00d4a8" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Area type="monotone" dataKey="Housing" stroke="#a855f7" fill="url(#gHousing)" strokeWidth={2} />
              <Area type="monotone" dataKey="Food" stroke="#ef4444" fill="url(#gFood)" strokeWidth={2} />
              <Area type="monotone" dataKey="Investment" stroke="#00d4a8" fill="url(#gInvest)" strokeWidth={2} />
              <Area type="monotone" dataKey="Shopping" stroke="#f97316" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="Entertainment" stroke="#ec4899" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="glass-card animate-fade-in-up stagger-6" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18, marginBottom: 20 }}>This Month</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[entry.name] || '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatINR(v)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row: Transactions + Guru Tip */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* Recent Transactions */}
        <div className="glass-card animate-fade-in-up stagger-7" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18, marginBottom: 16 }}>Recent Transactions</h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Merchant</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTxns.map(t => (
                  <tr key={t.id}>
                    <td style={{ color: '#f1f5f9', fontWeight: 500 }}>{t.merchant}</td>
                    <td><span className={`badge badge-${t.category.toLowerCase()}`}>{t.category}</span></td>
                    <td style={{ fontFamily: '"JetBrains Mono", monospace', color: '#f1f5f9' }}>{formatINR(t.amount)}</td>
                    <td>{formatDate(t.date)}</td>
                    <td><span className={`badge ${t.status === 'completed' ? 'pill-completed' : 'pill-pending'}`} style={{ borderRadius: 20 }}>{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Guru Tip */}
        <div className="glass-card hover-glow animate-fade-in-up stagger-8" style={{ padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'center', borderColor: 'rgba(245,158,11,0.15)' }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>{guruTip.avatar}</div>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, marginBottom: 4, color: '#f59e0b' }}>Guru Tip of the Day</h3>
          <p style={{ color: '#94a3b8', fontSize: 11, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 }}>{guruTip.guru}</p>
          <p style={{ color: '#f1f5f9', fontSize: 15, lineHeight: 1.7, fontStyle: 'italic' }}>"{guruTip.tip}"</p>
        </div>
      </div>
    </div>
  );
}
