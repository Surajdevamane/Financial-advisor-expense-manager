import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { ADVISOR_SYSTEM_PROMPT, GURU_PHILOSOPHIES } from '../data';
import { callAI } from '../helpers';

export default function FinancialAdvisor({ apiKey, aiProvider, showToast }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Namaste! 🙏 I\'m your AI Financial Advisor, combining wisdom from Warren Buffett, Robert Kiyosaki, and Ramit Sethi — tailored for Indian markets.\n\nI can help you with:\n• **Investment planning** (SIP, ELSS, PPF, NPS)\n• **Tax optimization** (80C, HRA, old vs new regime)\n• **Budget analysis** and savings strategies\n• **Debt management** and EMI planning\n\nHow can I help you build wealth today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeGuru, setActiveGuru] = useState(null);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, loading]);

  const quickPrompts = [
    'Analyse my spending',
    'How to save ₹10,000/month?',
    'Best SIP strategy for me',
    'Explain ELSS vs PPF',
  ];

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    if (!apiKey) { showToast('Please set API key to use AI features', 'error'); return; }
    const userMsg = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      // Filter: skip the initial welcome message (index 0 = assistant) for the API call
      // Gemini requires first message to be 'user' role
      const apiMessages = newMessages
        .slice(1) // skip hardcoded welcome message
        .map(m => ({ role: m.role, content: m.content }));
      const response = await callAI(apiKey, ADVISOR_SYSTEM_PROMPT, apiMessages, 1500, aiProvider);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (e) {
      showToast(`AI Error: ${e.message}`, 'error');
    }
    setLoading(false);
  };

  const renderMarkdown = (text) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('###')) return <h4 key={i} style={{ fontSize: 15, fontWeight: 600, color: '#00d4a8', margin: '12px 0 4px' }}>{line.replace(/^###\s*/, '')}</h4>;
      if (line.startsWith('##')) return <h3 key={i} style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', margin: '14px 0 6px' }}>{line.replace(/^##\s*/, '')}</h3>;
      if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} style={{ marginLeft: 16, marginBottom: 4 }}>{renderInline(line.slice(2))}</li>;
      if (line.match(/^\d+\.\s/)) return <li key={i} style={{ marginLeft: 16, marginBottom: 4, listStyleType: 'decimal' }}>{renderInline(line.replace(/^\d+\.\s/, ''))}</li>;
      if (line.trim() === '') return <div key={i} style={{ height: 8 }} />;
      return <p key={i} style={{ marginBottom: 6 }}>{renderInline(line)}</p>;
    });
  };

  const renderInline = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((p, i) => {
      if (p.startsWith('**') && p.endsWith('**')) return <strong key={i} style={{ color: '#00d4a8' }}>{p.slice(2, -2)}</strong>;
      return <span key={i}>{p}</span>;
    });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, height: 'calc(100vh - 48px)' }}>
      {/* Chat Panel */}
      <div className="glass-card-static animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #00d4a8, #00b894)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={20} color="#0a0f1e" />
          </div>
          <div>
            <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 18 }}>Your AI Financial Advisor</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d4a8', animation: 'pulse-dot 2s infinite' }} />
              <span style={{ fontSize: 11, color: '#00d4a8' }}>Online</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={chatRef} style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map((msg, i) => (
            <div key={i} className={msg.role === 'user' ? 'message-user' : 'message-assistant'}>
              <div style={{
                padding: '14px 18px',
                borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                background: msg.role === 'user' ? 'rgba(0,212,168,0.12)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${msg.role === 'user' ? 'rgba(0,212,168,0.2)' : 'rgba(255,255,255,0.05)'}`,
              }}>
                <div className="message-content" style={{ fontSize: 14, lineHeight: 1.7 }}>
                  {renderMarkdown(msg.content)}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="message-assistant">
              <div style={{ padding: '14px 18px', borderRadius: '16px 16px 16px 4px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="typing-dots"><span /><span /><span /></div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div style={{ padding: '0 24px 12px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {quickPrompts.map(p => (
            <button key={p} className="chip" onClick={() => sendMessage(p)}>{p}</button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '12px 24px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 12 }}>
          <input
            className="input-field"
            placeholder="Ask about investments, tax saving, budgets..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !loading && sendMessage(input)}
          />
          <button className="btn-primary" onClick={() => sendMessage(input)} disabled={loading || !input.trim()} style={{ padding: '10px 16px' }}>
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Guru Philosophy Sidebar */}
      <div className="animate-fade-in-up stagger-2" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: 16, color: '#94a3b8' }}>Guru Philosophies</h3>
        {GURU_PHILOSOPHIES.map((guru, i) => (
          <div
            key={guru.name}
            className={`glass-card stagger-${i + 3} animate-fade-in-up`}
            style={{
              padding: 20,
              cursor: 'pointer',
              borderColor: activeGuru === guru.name ? `${guru.color}40` : undefined,
              background: activeGuru === guru.name ? `${guru.color}08` : undefined,
            }}
            onClick={() => setActiveGuru(activeGuru === guru.name ? null : guru.name)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 24 }}>{guru.avatar}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: guru.color }}>{guru.name}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{guru.title}</div>
              </div>
            </div>
            {(activeGuru === guru.name) && (
              <ul style={{ marginTop: 8 }}>
                {guru.principles.map((p, j) => (
                  <li key={j} style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6, paddingLeft: 12, position: 'relative', listStyle: 'none' }}>
                    <span style={{ position: 'absolute', left: 0, color: guru.color }}>•</span>
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
