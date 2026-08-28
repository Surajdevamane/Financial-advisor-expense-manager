import React, { useState } from 'react';
import { Plus, MessageSquare, Search, ArrowUpDown } from 'lucide-react';
import { CATEGORIES, PAYMENT_MODES, SMS_SYSTEM_PROMPT } from '../data';
import { formatINR, formatDate, callAI, sumAmounts } from '../helpers';

export default function ExpenseTracker({ transactions, addTransaction, apiKey, aiProvider, showToast }) {
  const [mode, setMode] = useState('manual');
  const [form, setForm] = useState({ date: new Date().toISOString().split('T')[0], merchant: '', category: 'Food', amount: '', mode: 'UPI', notes: '' });
  const [smsText, setSmsText] = useState('');
  const [parsedResult, setParsedResult] = useState(null);
  const [parsing, setParsing] = useState(false);
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [filterCat, setFilterCat] = useState('All');
  const total = sumAmounts(transactions);

  const handleAdd = () => {
    if (!form.merchant || !form.amount) { showToast('Please fill merchant & amount', 'error'); return; }
    addTransaction({ ...form, amount: parseFloat(form.amount) });
    setForm({ date: new Date().toISOString().split('T')[0], merchant: '', category: 'Food', amount: '', mode: 'UPI', notes: '' });
  };

  const handleParse = async () => {
    if (!apiKey) { showToast('Please set API key first', 'error'); return; }
    if (!smsText.trim()) { showToast('Paste an SMS first', 'error'); return; }
    setParsing(true); setParsedResult(null);
    try {
      const result = await callAI(apiKey, SMS_SYSTEM_PROMPT, [{ role: 'user', content: smsText }], 500, aiProvider);
      // Strip markdown code fences if AI wraps JSON in ```json ... ```
      const cleanResult = result.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();
      const parsed = JSON.parse(cleanResult);
      setParsedResult(parsed);
    } catch (e) {
      showToast(`Parse failed: ${e.message}`, 'error');
    }
    setParsing(false);
  };

  const confirmParsed = () => {
    if (!parsedResult) return;
    addTransaction({
      date: parsedResult.date || new Date().toISOString().split('T')[0],
      merchant: parsedResult.merchant || 'Unknown',
      category: parsedResult.category || 'Other',
      amount: parseFloat(parsedResult.amount) || 0,
      mode: parsedResult.payment_mode || 'UPI',
      notes: 'Parsed from SMS',
    });
    setParsedResult(null); setSmsText('');
  };

  const sorted = [...transactions]
    .filter(t => filterCat === 'All' || t.category === filterCat)
    .sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortField === 'date') return mul * (new Date(a.date) - new Date(b.date));
      if (sortField === 'amount') return mul * (a.amount - b.amount);
      return mul * a.merchant.localeCompare(b.merchant);
    });

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 className="animate-fade-in-up" style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, marginBottom: 4 }}>Expense Tracker</h1>
        <p className="animate-fade-in-up stagger-1" style={{ color: '#94a3b8', fontSize: 14 }}>Track, parse, and manage every rupee</p>
      </div>

      {/* Running Total */}
      <div className="glass-card animate-fade-in-up stagger-2" style={{ padding: '16px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: '#94a3b8', fontSize: 14 }}>Total Tracked Expenses</span>
        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 22, fontWeight: 700, color: '#00d4a8' }}>{formatINR(total)}</span>
      </div>

      {/* Mode Toggle */}
      <div className="animate-fade-in-up stagger-3" style={{ marginBottom: 20 }}>
        <div className="toggle-container" style={{ display: 'inline-flex' }}>
          <button className={`toggle-btn ${mode === 'manual' ? 'active' : ''}`} onClick={() => setMode('manual')}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Plus size={14} /> Manual Entry</span>
          </button>
          <button className={`toggle-btn ${mode === 'sms' ? 'active' : ''}`} onClick={() => setMode('sms')}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MessageSquare size={14} /> SMS Parser</span>
          </button>
        </div>
      </div>

      {/* Manual Entry Form */}
      {mode === 'manual' && (
        <div className="glass-card animate-scale-in" style={{ padding: 24, marginBottom: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Date</label>
              <input type="date" className="input-field" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Merchant Name</label>
              <input className="input-field" placeholder="e.g. Swiggy" value={form.merchant} onChange={e => setForm({ ...form, merchant: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Category</label>
              <select className="input-field" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Amount (₹)</label>
              <input className="input-field" type="number" placeholder="0" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} style={{ fontFamily: '"JetBrains Mono", monospace' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Payment Mode</label>
              <select className="input-field" value={form.mode} onChange={e => setForm({ ...form, mode: e.target.value })}>
                {PAYMENT_MODES.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Notes</label>
              <input className="input-field" placeholder="Optional note" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
          <button className="btn-primary" onClick={handleAdd}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={16} /> Add Transaction</span>
          </button>
        </div>
      )}

      {/* SMS Parser */}
      {mode === 'sms' && (
        <div className="glass-card animate-scale-in" style={{ padding: 24, marginBottom: 24 }}>
          <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Paste your UPI/bank SMS here</label>
          <textarea className="input-field" value={smsText} onChange={e => setSmsText(e.target.value)}
            placeholder="e.g. Rs.486.00 debited from A/c XX1234 on 28-Apr-26. UPI txn to SWIGGY. Ref 412345678901. If not done by you call..."
            style={{ minHeight: 120, marginBottom: 16 }} />
          <button className="btn-primary" onClick={handleParse} disabled={parsing}>
            {parsing ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Parsing your transaction...</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Search size={16} /> Parse SMS</span>
            )}
          </button>
          {parsedResult && (
            <div style={{ marginTop: 20, padding: 20, background: 'rgba(0,212,168,0.06)', border: '1px solid rgba(0,212,168,0.15)', borderRadius: 12 }}>
              <h4 style={{ fontSize: 14, color: '#00d4a8', marginBottom: 12 }}>Parsed Result</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
                {[['Merchant', parsedResult.merchant], ['Amount', `₹${parsedResult.amount}`], ['Date', parsedResult.date], ['Mode', parsedResult.payment_mode], ['Category', parsedResult.category]].map(([k, v]) => (
                  <div key={k}>
                    <span style={{ fontSize: 11, color: '#94a3b8', display: 'block' }}>{k}</span>
                    <span style={{ fontSize: 14, fontWeight: 600, fontFamily: k === 'Amount' ? '"JetBrains Mono", monospace' : 'inherit' }}>{v}</span>
                  </div>
                ))}
              </div>
              <button className="btn-primary" onClick={confirmParsed}>Confirm & Add</button>
            </div>
          )}
        </div>
      )}

      {/* Filter & Table */}
      <div className="glass-card animate-fade-in-up stagger-5" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18 }}>All Transactions ({sorted.length})</h3>
          <select className="input-field" style={{ width: 160 }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ overflowX: 'auto', maxHeight: 480, overflowY: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort('date')} style={{ cursor: 'pointer' }}>Date <ArrowUpDown size={10} style={{ display: 'inline', opacity: 0.5 }} /></th>
                <th onClick={() => toggleSort('merchant')} style={{ cursor: 'pointer' }}>Merchant <ArrowUpDown size={10} style={{ display: 'inline', opacity: 0.5 }} /></th>
                <th>Category</th>
                <th onClick={() => toggleSort('amount')} style={{ cursor: 'pointer' }}>Amount <ArrowUpDown size={10} style={{ display: 'inline', opacity: 0.5 }} /></th>
                <th>Mode</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(t => (
                <tr key={t.id}>
                  <td style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{formatDate(t.date)}</td>
                  <td style={{ color: '#f1f5f9', fontWeight: 500 }}>{t.merchant}</td>
                  <td><span className={`badge badge-${t.category.toLowerCase()}`}>{t.category}</span></td>
                  <td style={{ fontFamily: '"JetBrains Mono", monospace', color: '#f1f5f9', fontWeight: 600 }}>{formatINR(t.amount)}</td>
                  <td><span className="badge" style={{ background: 'rgba(255,255,255,0.06)', color: '#94a3b8' }}>{t.mode}</span></td>
                  <td style={{ color: '#64748b', fontSize: 12 }}>{t.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
