// ============================================
// UTILITY / HELPER FUNCTIONS
// ============================================

// Format number in Indian currency style: ₹X,XX,XXX
export function formatINR(num) {
  if (num === undefined || num === null) return '₹0';
  const n = Math.abs(Math.round(num));
  const s = n.toString();
  if (s.length <= 3) return `₹${s}`;
  let result = s.slice(-3);
  let remaining = s.slice(0, -3);
  while (remaining.length > 2) {
    result = remaining.slice(-2) + ',' + result;
    remaining = remaining.slice(0, -2);
  }
  if (remaining.length > 0) result = remaining + ',' + result;
  return (num < 0 ? '-₹' : '₹') + result;
}

// Get current month's transactions
export function getCurrentMonthTxns(transactions) {
  const now = new Date();
  const m = now.getMonth();
  const y = now.getFullYear();
  return transactions.filter(t => {
    const td = new Date(t.date);
    return td.getMonth() === m && td.getFullYear() === y;
  });
}

// Get previous month's transactions
export function getPrevMonthTxns(transactions) {
  const now = new Date();
  let m = now.getMonth() - 1;
  let y = now.getFullYear();
  if (m < 0) { m = 11; y--; }
  return transactions.filter(t => {
    const td = new Date(t.date);
    return td.getMonth() === m && td.getFullYear() === y;
  });
}

// Sum amounts
export function sumAmounts(txns) {
  return txns.reduce((s, t) => s + t.amount, 0);
}

// Group by category
export function groupByCategory(txns) {
  const g = {};
  txns.forEach(t => {
    g[t.category] = (g[t.category] || 0) + t.amount;
  });
  return Object.entries(g).map(([name, value]) => ({ name, value }));
}

// Group by payment mode
export function groupByPaymentMode(txns) {
  const g = {};
  txns.forEach(t => {
    g[t.mode] = (g[t.mode] || 0) + t.amount;
  });
  return Object.entries(g).map(([name, value]) => ({ name, value }));
}

// Top merchants
export function topMerchants(txns, n = 5) {
  const g = {};
  txns.forEach(t => {
    g[t.merchant] = (g[t.merchant] || 0) + t.amount;
  });
  return Object.entries(g)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([name, amount]) => ({ name, amount }));
}

// Daily spend trend
export function dailySpendTrend(txns) {
  const g = {};
  txns.forEach(t => {
    const day = t.date.slice(8, 10);
    g[day] = (g[day] || 0) + t.amount;
  });
  return Object.entries(g)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([day, amount]) => ({ day: `Day ${parseInt(day)}`, amount }));
}

// Weekly category spend
export function weeklyCategorySpend(txns) {
  const weeks = {};
  txns.forEach(t => {
    const d = new Date(t.date);
    const weekNum = Math.ceil(d.getDate() / 7);
    const key = `Week ${weekNum}`;
    if (!weeks[key]) weeks[key] = { week: key };
    weeks[key][t.category] = (weeks[key][t.category] || 0) + t.amount;
  });
  return Object.values(weeks).sort((a, b) => a.week.localeCompare(b.week));
}

// ============================================
// SUPPORTED AI PROVIDERS
// ============================================
export const AI_PROVIDERS = [
  { id: 'gemini',    label: 'Google Gemini',  model: 'gemini-2.0-flash', color: '#4285f4', icon: '🔷' },
  { id: 'openai',    label: 'OpenAI',         model: 'gpt-4o-mini',      color: '#00d4a8', icon: '🟢' },
  { id: 'anthropic', label: 'Anthropic',      model: 'claude-sonnet-4-20250514', color: '#a855f7', icon: '🟣' },
];

// Auto-detect provider from key prefix (best-guess fallback)
export function detectProvider(apiKey) {
  if (!apiKey) return 'gemini';
  if (apiKey.startsWith('sk-ant-')) return 'anthropic';
  if (apiKey.startsWith('sk-')) return 'openai';
  if (apiKey.startsWith('AIza')) return 'gemini';
  return 'gemini'; // default
}

// ============================================
// UNIFIED AI API CALL — routes to correct provider
// ============================================
export async function callAI(apiKey, systemPrompt, messages, maxTokens = 1000, provider) {
  // If provider not passed, auto-detect from key
  const p = provider || detectProvider(apiKey);

  switch (p) {
    case 'anthropic': return callAnthropic(apiKey, systemPrompt, messages, maxTokens);
    case 'openai':    return callOpenAI(apiKey, systemPrompt, messages, maxTokens);
    case 'gemini':    return callGemini(apiKey, systemPrompt, messages, maxTokens);
    default:          return callGemini(apiKey, systemPrompt, messages, maxTokens);
  }
}

// ============================================
// ANTHROPIC (Claude)
// ============================================
async function callAnthropic(apiKey, systemPrompt, messages, maxTokens) {
  // Anthropic requires first message to be 'user' and no consecutive same-role messages
  let filteredMessages = messages.filter(m => m.role === 'user' || m.role === 'assistant');
  if (filteredMessages.length > 0 && filteredMessages[0].role !== 'user') {
    filteredMessages = filteredMessages.slice(1);
  }
  // Merge consecutive same-role messages
  const mergedMessages = [];
  for (const msg of filteredMessages) {
    if (mergedMessages.length > 0 && mergedMessages[mergedMessages.length - 1].role === msg.role) {
      mergedMessages[mergedMessages.length - 1].content += '\n' + msg.content;
    } else {
      mergedMessages.push({ role: msg.role, content: msg.content });
    }
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: mergedMessages
    })
  });
  if (!response.ok) throw new Error(await parseFriendlyError(response, 'anthropic'));
  const data = await response.json();
  return data.content[0].text;
}

// ============================================
// OPENAI (GPT-4o-mini)
// ============================================
async function callOpenAI(apiKey, systemPrompt, messages, maxTokens) {
  const openaiMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map(m => ({ role: m.role, content: m.content }))
  ];
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      max_tokens: maxTokens,
      messages: openaiMessages
    })
  });
  if (!response.ok) throw new Error(await parseFriendlyError(response, 'openai'));
  const data = await response.json();
  return data.choices[0].message.content;
}

// ============================================
// GOOGLE GEMINI (gemini-2.0-flash)
// ============================================
async function callGemini(apiKey, systemPrompt, messages, maxTokens) {
  // Build Gemini contents array from conversation history
  let contents = messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));

  // Gemini requires at least one message and first must be 'user'
  if (contents.length === 0) {
    contents = [{ role: 'user', parts: [{ text: 'Hello' }] }];
  }

  // Ensure first message is 'user' role (Gemini requirement)
  if (contents[0].role !== 'user') {
    contents = contents.filter(c => c.role === 'user' || contents.indexOf(c) > 0);
    if (contents.length === 0 || contents[0].role !== 'user') {
      contents.unshift({ role: 'user', parts: [{ text: 'Hello' }] });
    }
  }

  // Merge consecutive same-role messages (Gemini doesn't allow them)
  const mergedContents = [];
  for (const msg of contents) {
    if (mergedContents.length > 0 && mergedContents[mergedContents.length - 1].role === msg.role) {
      mergedContents[mergedContents.length - 1].parts[0].text += '\n' + msg.parts[0].text;
    } else {
      mergedContents.push({ ...msg, parts: [{ text: msg.parts[0].text }] });
    }
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: mergedContents,
        generationConfig: {
          maxOutputTokens: maxTokens,
          temperature: 0.7,
        }
      })
    }
  );
  if (!response.ok) throw new Error(await parseFriendlyError(response, 'gemini'));
  const data = await response.json();
  // Extract text from Gemini response
  const candidate = data.candidates?.[0];
  if (!candidate || !candidate.content?.parts?.[0]?.text) {
    throw new Error('No response generated. The model may have blocked this request.');
  }
  return candidate.content.parts[0].text;
}

// ============================================
// FRIENDLY ERROR PARSER (all providers)
// ============================================
async function parseFriendlyError(response, provider) {
  const errText = await response.text();
  let friendlyMsg = `API Error (${response.status})`;
  try {
    const errJson = JSON.parse(errText);
    const msg = errJson?.error?.message || '';

    if (response.status === 401 || response.status === 403) {
      friendlyMsg = '🔑 Invalid API key. Please check your key and try again.';
    } else if (response.status === 429) {
      friendlyMsg = '⏳ Rate limit reached. Please wait a moment and try again.';
    } else if (provider === 'anthropic') {
      if (response.status === 400 && msg.includes('credit balance')) {
        friendlyMsg = '💳 Insufficient Anthropic credits. Add credits at console.anthropic.com → Billing.';
      } else if (response.status === 529) {
        friendlyMsg = '🔧 Anthropic servers overloaded. Please try again shortly.';
      } else if (msg) { friendlyMsg = msg; }
    } else if (provider === 'openai') {
      if (response.status === 402 || (msg && msg.includes('quota'))) {
        friendlyMsg = '💳 Insufficient OpenAI credits. Add credits at platform.openai.com → Billing.';
      } else if (response.status === 503) {
        friendlyMsg = '🔧 OpenAI servers overloaded. Please try again shortly.';
      } else if (msg) { friendlyMsg = msg; }
    } else if (provider === 'gemini') {
      if (msg && msg.includes('API key not valid')) {
        friendlyMsg = '🔑 Invalid Gemini API key. Get a free key at aistudio.google.com → API Keys.';
      } else if (msg && msg.includes('quota')) {
        friendlyMsg = '💳 Gemini quota exceeded. Check your usage at console.cloud.google.com.';
      } else if (msg) { friendlyMsg = msg; }
    }
  } catch {
    friendlyMsg = `API Error (${response.status}): ${errText.slice(0, 200)}`;
  }
  return friendlyMsg;
}

// Format date for display
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Category to badge class
export function categoryBadgeClass(cat) {
  return `badge badge-${cat.toLowerCase()}`;
}

// Status to pill class
export function statusPillClass(status) {
  return `pill-${status}`;
}
