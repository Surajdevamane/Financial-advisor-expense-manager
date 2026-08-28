import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calculator, BookOpen, Shield, Zap } from 'lucide-react';
import { INVESTMENT_PRODUCTS, GURU_PHILOSOPHIES } from '../data';
import { formatINR } from '../helpers';

export default function InvestmentGuide() {
  const [sipAmount, setSipAmount] = useState(5000);
  const [sipReturn, setSipReturn] = useState(12);
  const [sipYears, setSipYears] = useState(15);

  const sipData = useMemo(() => {
    const monthlyRate = sipReturn / 100 / 12;
    const data = [];
    let totalInvested = 0;
    let totalValue = 0;
    for (let y = 1; y <= sipYears; y++) {
      const months = y * 12;
      totalInvested = sipAmount * months;
      totalValue = sipAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      data.push({ year: `Yr ${y}`, invested: Math.round(totalInvested), value: Math.round(totalValue) });
    }
    return data;
  }, [sipAmount, sipReturn, sipYears]);

  const totalInvested = sipData.length > 0 ? sipData[sipData.length - 1].invested : 0;
  const maturityValue = sipData.length > 0 ? sipData[sipData.length - 1].value : 0;
  const estimatedReturns = maturityValue - totalInvested;

  const guruIcons = [BookOpen, Shield, Zap];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 className="animate-fade-in-up" style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, marginBottom: 4 }}>Investment Guide</h1>
        <p className="animate-fade-in-up stagger-1" style={{ color: '#94a3b8', fontSize: 14 }}>Indian financial products — compared and explained</p>
      </div>

      {/* Product Table */}
      <div className="glass-card animate-fade-in-up stagger-2" style={{ padding: 24, marginBottom: 24, overflowX: 'auto' }}>
        <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18, marginBottom: 16 }}>Product Comparison</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Min Investment</th>
              <th>Returns (Approx)</th>
              <th>Lock-in</th>
              <th>Tax Benefit</th>
              <th>Risk</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            {INVESTMENT_PRODUCTS.map((p, i) => {
              const riskColor = p.risk === 'Very Low' ? '#00d4a8' : p.risk === 'Low' ? '#00d4a8' : p.risk === 'Medium' ? '#f59e0b' : p.risk === 'Med-High' ? '#f97316' : p.risk === 'High' ? '#ef4444' : '#ef4444';
              return (
                <tr key={p.product}>
                  <td style={{ color: '#f1f5f9', fontWeight: 600, fontFamily: '"JetBrains Mono", monospace' }}>{p.product}</td>
                  <td style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{p.minInvestment}</td>
                  <td style={{ color: '#00d4a8', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{p.returns}</td>
                  <td style={{ fontSize: 12 }}>{p.lockIn}</td>
                  <td><span className="badge badge-investment" style={{ fontSize: 10 }}>{p.taxBenefit}</span></td>
                  <td><span className="badge" style={{ background: `${riskColor}15`, color: riskColor, fontSize: 10 }}>{p.risk}</span></td>
                  <td style={{ fontSize: 12, color: '#94a3b8' }}>{p.bestFor}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Guru Philosophy Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {GURU_PHILOSOPHIES.map((guru, i) => {
          const Icon = guruIcons[i];
          return (
            <div key={guru.name} className={`glass-card hover-glow animate-fade-in-up stagger-${i + 3}`} style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${guru.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color={guru.color} />
                </div>
                <div>
                  <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, color: guru.color }}>{guru.name}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{guru.title}</div>
                </div>
              </div>
              <ul style={{ padding: 0 }}>
                {guru.principles.map((p, j) => (
                  <li key={j} style={{ fontSize: 13, color: '#94a3b8', marginBottom: 8, paddingLeft: 16, position: 'relative', listStyle: 'none', lineHeight: 1.5 }}>
                    <span style={{ position: 'absolute', left: 0, color: guru.color }}>→</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* SIP Calculator */}
      <div className="glass-card animate-fade-in-up stagger-6" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <Calculator size={22} color="#00d4a8" />
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18 }}>SIP Calculator</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 32 }}>
          {/* Inputs */}
          <div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <label style={{ fontSize: 13, color: '#94a3b8' }}>Monthly SIP Amount</label>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, color: '#00d4a8', fontWeight: 700 }}>{formatINR(sipAmount)}</span>
              </div>
              <input type="range" min={500} max={100000} step={500} value={sipAmount} onChange={e => setSipAmount(parseInt(e.target.value))} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <label style={{ fontSize: 13, color: '#94a3b8' }}>Expected Annual Return</label>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, color: '#f59e0b', fontWeight: 700 }}>{sipReturn}%</span>
              </div>
              <input type="range" min={1} max={30} step={0.5} value={sipReturn} onChange={e => setSipReturn(parseFloat(e.target.value))} />
            </div>
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <label style={{ fontSize: 13, color: '#94a3b8' }}>Duration</label>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, color: '#a855f7', fontWeight: 700 }}>{sipYears} years</span>
              </div>
              <input type="range" min={1} max={30} step={1} value={sipYears} onChange={e => setSipYears(parseInt(e.target.value))} />
            </div>

            {/* Results */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Total Invested', totalInvested, '#94a3b8'],
                ['Est. Returns', estimatedReturns, '#f59e0b'],
                ['Maturity Value', maturityValue, '#00d4a8'],
              ].map(([label, val, color]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontSize: 13, color: '#94a3b8' }}>{label}</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 16, fontWeight: 700, color }}>{formatINR(val)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={sipData}>
                <defs>
                  <linearGradient id="gValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4a8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00d4a8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gInvested" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={v => v >= 10000000 ? `₹${(v / 10000000).toFixed(1)}Cr` : v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => formatINR(v)} />
                <Area type="monotone" dataKey="invested" stroke="#94a3b8" fill="url(#gInvested)" strokeWidth={2} name="Invested" />
                <Area type="monotone" dataKey="value" stroke="#00d4a8" fill="url(#gValue)" strokeWidth={2} name="Value" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
