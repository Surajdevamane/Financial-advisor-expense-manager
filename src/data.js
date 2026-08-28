// ============================================
// MOCK TRANSACTIONS (25-30 realistic Indian entries)
// ============================================
const today = new Date();
const d = (daysAgo) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() - daysAgo);
  return dt.toISOString().split('T')[0];
};

export const INITIAL_TRANSACTIONS = [
  { id: 1, date: d(1), merchant: 'Swiggy', category: 'Food', amount: 486, mode: 'UPI', notes: 'Dinner order', status: 'completed' },
  { id: 2, date: d(1), merchant: 'Ola', category: 'Transport', amount: 234, mode: 'UPI', notes: 'Office commute', status: 'completed' },
  { id: 3, date: d(2), merchant: 'BigBasket', category: 'Food', amount: 1872, mode: 'UPI', notes: 'Weekly groceries', status: 'completed' },
  { id: 4, date: d(3), merchant: 'Netflix', category: 'Entertainment', amount: 649, mode: 'Card', notes: 'Monthly subscription', status: 'completed' },
  { id: 5, date: d(4), merchant: 'Amazon', category: 'Shopping', amount: 2499, mode: 'Card', notes: 'Wireless earbuds', status: 'completed' },
  { id: 6, date: d(5), merchant: 'Apollo Pharmacy', category: 'Healthcare', amount: 780, mode: 'UPI', notes: 'Monthly medicines', status: 'completed' },
  { id: 7, date: d(6), merchant: 'HDFC EMI', category: 'Housing', amount: 18500, mode: 'NetBanking', notes: 'Home loan EMI', status: 'completed' },
  { id: 8, date: d(7), merchant: 'LIC Premium', category: 'Investment', amount: 3200, mode: 'NetBanking', notes: 'Term insurance', status: 'completed' },
  { id: 9, date: d(8), merchant: 'Zerodha SIP', category: 'Investment', amount: 5000, mode: 'NetBanking', notes: 'Nifty 50 index fund', status: 'completed' },
  { id: 10, date: d(10), merchant: 'BESCOM', category: 'Utilities', amount: 1450, mode: 'UPI', notes: 'Electricity bill', status: 'completed' },
  { id: 11, date: d(11), merchant: 'Reliance Jio', category: 'Utilities', amount: 399, mode: 'UPI', notes: 'Mobile recharge', status: 'completed' },
  { id: 12, date: d(12), merchant: 'Zomato', category: 'Food', amount: 362, mode: 'UPI', notes: 'Lunch order', status: 'completed' },
  { id: 13, date: d(14), merchant: 'BookMyShow', category: 'Entertainment', amount: 580, mode: 'UPI', notes: 'Movie tickets', status: 'completed' },
  { id: 14, date: d(15), merchant: 'Cult.fit', category: 'Healthcare', amount: 1500, mode: 'Card', notes: 'Gym membership', status: 'completed' },
  { id: 15, date: d(17), merchant: 'Myntra', category: 'Shopping', amount: 1899, mode: 'Card', notes: 'Formal shirt', status: 'completed' },
  { id: 16, date: d(18), merchant: 'Local Kirana', category: 'Food', amount: 650, mode: 'Cash', notes: 'Daily essentials', status: 'completed' },
  { id: 17, date: d(20), merchant: 'PVR Cinemas', category: 'Entertainment', amount: 890, mode: 'UPI', notes: 'Weekend movie', status: 'completed' },
  { id: 18, date: d(22), merchant: 'Metro Card', category: 'Transport', amount: 500, mode: 'Cash', notes: 'Metro recharge', status: 'completed' },
  { id: 19, date: d(25), merchant: 'Swiggy', category: 'Food', amount: 520, mode: 'UPI', notes: 'Family dinner', status: 'completed' },
  { id: 20, date: d(28), merchant: 'Amazon Prime', category: 'Entertainment', amount: 1499, mode: 'Card', notes: 'Annual plan', status: 'pending' },
  { id: 21, date: d(30), merchant: 'Uber', category: 'Transport', amount: 312, mode: 'UPI', notes: 'Airport drop', status: 'completed' },
  { id: 22, date: d(35), merchant: 'DMart', category: 'Food', amount: 2340, mode: 'Card', notes: 'Monthly groceries', status: 'completed' },
  { id: 23, date: d(38), merchant: 'HDFC EMI', category: 'Housing', amount: 18500, mode: 'NetBanking', notes: 'Home loan EMI', status: 'completed' },
  { id: 24, date: d(40), merchant: 'Zerodha SIP', category: 'Investment', amount: 5000, mode: 'NetBanking', notes: 'Index fund SIP', status: 'completed' },
  { id: 25, date: d(42), merchant: 'Croma', category: 'Shopping', amount: 4599, mode: 'Card', notes: 'Phone charger & cable', status: 'completed' },
  { id: 26, date: d(45), merchant: 'Practo', category: 'Healthcare', amount: 600, mode: 'UPI', notes: 'Doctor consultation', status: 'completed' },
  { id: 27, date: d(48), merchant: 'Rapido', category: 'Transport', amount: 89, mode: 'UPI', notes: 'Short ride', status: 'completed' },
  { id: 28, date: d(50), merchant: 'Zomato', category: 'Food', amount: 445, mode: 'UPI', notes: 'Weekend brunch', status: 'completed' },
  { id: 29, date: d(52), merchant: 'ACT Fibernet', category: 'Utilities', amount: 999, mode: 'NetBanking', notes: 'Internet bill', status: 'completed' },
  { id: 30, date: d(55), merchant: 'BESCOM', category: 'Utilities', amount: 1320, mode: 'UPI', notes: 'Electricity bill', status: 'completed' },
];

// ============================================
// GURU TIPS
// ============================================
export const GURU_TIPS = [
  { guru: 'Warren Buffett', tip: 'Do not save what is left after spending, but spend what is left after saving.', avatar: '🎩' },
  { guru: 'Robert Kiyosaki', tip: 'It\'s not how much money you make, but how much money you keep, how hard it works for you.', avatar: '📘' },
  { guru: 'Ramit Sethi', tip: 'Automate your finances so your money goes where it should — before you can spend it.', avatar: '⚡' },
  { guru: 'Warren Buffett', tip: 'Rule No.1: Never lose money. Rule No.2: Never forget Rule No.1.', avatar: '🎩' },
  { guru: 'Robert Kiyosaki', tip: 'The richest people in the world look for and build networks; everyone else looks for work.', avatar: '📘' },
  { guru: 'Ramit Sethi', tip: 'Spend extravagantly on the things you love, and cut costs mercilessly on the things you don\'t.', avatar: '⚡' },
  { guru: 'Warren Buffett', tip: 'Price is what you pay. Value is what you get.', avatar: '🎩' },
  { guru: 'Robert Kiyosaki', tip: 'An asset puts money in your pocket. A liability takes money out. Know the difference.', avatar: '📘' },
  { guru: 'Ramit Sethi', tip: 'The single most important factor in growing your wealth is the amount you save and invest.', avatar: '⚡' },
];

// ============================================
// SYSTEM PROMPTS
// ============================================
export const ADVISOR_SYSTEM_PROMPT = `You are an expert Indian financial advisor combining principles from Warren Buffett (value investing), Robert Kiyosaki (assets vs liabilities), and Ramit Sethi (automation & psychology). You specialise in Indian financial products: PPF, ELSS, SIP, NPS, FD, NSC, Sukanya Samriddhi. You know Indian tax slabs (old vs new regime), 80C deductions, HRA exemptions, and LTCG/STCG rules. Always give practical, actionable advice tailored to Indian users. Format responses with clear sections. Add a relevant quote from one financial guru per response. Never give specific stock tips. Always recommend consulting a SEBI-registered advisor for major decisions.`;

export const SMS_SYSTEM_PROMPT = `You are a financial data extractor. Extract from the SMS: merchant, amount, date, payment_mode. Return ONLY valid JSON: {"merchant": "...", "amount": ..., "date": "YYYY-MM-DD", "payment_mode": "...", "category": "..."}. Detect category from merchant name. Categories: Food, Transport, Housing, Entertainment, Healthcare, Shopping, Utilities, Investment, Other. Use INR amounts. If date is not clear, use today's date.`;

export const REPORT_SYSTEM_PROMPT = `Analyse this monthly spending summary for an Indian user and write a concise financial health report with: 1) Spending patterns 2) Anomalies or concerns 3) Specific savings opportunities 4) Investment recommendations 5) One action to take this week. Use INR formatting. Be specific and practical.`;

export const BUDGET_SYSTEM_PROMPT = `You are an expert Indian financial advisor. Analyse the user's budget data and provide personalised recommendations. Consider the 50/30/20 rule adapted for Indian context. Suggest specific Indian financial products (SIP, PPF, ELSS, NPS, FD) for savings allocation. Be practical and actionable. Use INR formatting.`;

// ============================================
// INVESTMENT PRODUCTS DATA
// ============================================
export const INVESTMENT_PRODUCTS = [
  { product: 'PPF', minInvestment: '₹500/year', returns: '7.1% (Govt)', lockIn: '15 years', taxBenefit: '80C (EEE)', risk: 'Very Low', bestFor: 'Long-term safe savings' },
  { product: 'ELSS', minInvestment: '₹500', returns: '12-15%', lockIn: '3 years', taxBenefit: '80C', risk: 'High', bestFor: 'Tax saving + wealth creation' },
  { product: 'NPS', minInvestment: '₹1,000/year', returns: '9-12%', lockIn: 'Till 60', taxBenefit: '80C + 80CCD', risk: 'Medium', bestFor: 'Retirement planning' },
  { product: 'SIP (MF)', minInvestment: '₹100', returns: '12-18%', lockIn: 'None*', taxBenefit: 'ELSS only', risk: 'Med-High', bestFor: 'Wealth building' },
  { product: 'FD', minInvestment: '₹1,000', returns: '6-7.5%', lockIn: '7 days–10 yrs', taxBenefit: '80C (5yr)', risk: 'Very Low', bestFor: 'Capital preservation' },
  { product: 'NSC', minInvestment: '₹1,000', returns: '7.7%', lockIn: '5 years', taxBenefit: '80C', risk: 'Very Low', bestFor: 'Guaranteed returns' },
  { product: 'Sukanya', minInvestment: '₹250/year', returns: '8.2%', lockIn: '21 years', taxBenefit: '80C (EEE)', risk: 'Very Low', bestFor: 'Girl child future' },
  { product: 'RD', minInvestment: '₹100/month', returns: '6-7%', lockIn: '6m–10 yrs', taxBenefit: 'None', risk: 'Very Low', bestFor: 'Disciplined monthly saving' },
  { product: 'Gold ETF', minInvestment: '₹500', returns: '8-10%', lockIn: 'None', taxBenefit: 'LTCG after 3yr', risk: 'Medium', bestFor: 'Portfolio diversification' },
  { product: 'Stocks', minInvestment: '₹1', returns: 'Variable', lockIn: 'None', taxBenefit: 'LTCG >1yr', risk: 'Very High', bestFor: 'High-growth potential' },
];

// ============================================
// GURU PHILOSOPHY CARDS
// ============================================
export const GURU_PHILOSOPHIES = [
  {
    name: 'Warren Buffett',
    avatar: '🎩',
    title: 'Value Investing',
    color: '#3b82f6',
    principles: [
      'Buy wonderful companies at fair prices',
      'Think long-term — decades, not days',
      'Stay within your circle of competence',
      'Margin of safety is non-negotiable',
    ],
  },
  {
    name: 'Robert Kiyosaki',
    avatar: '📘',
    title: 'Assets vs Liabilities',
    color: '#a855f7',
    principles: [
      'Build assets that generate income',
      'Your house is a liability, not an asset',
      'Financial education > formal education',
      'Make money work for you',
    ],
  },
  {
    name: 'Ramit Sethi',
    avatar: '⚡',
    title: 'Conscious Spending',
    color: '#f59e0b',
    principles: [
      'Automate savings & investments',
      'Spend guilt-free on what you love',
      'Cut ruthlessly on what you don\'t',
      'Negotiate big wins, not lattes',
    ],
  },
];

// ============================================
// CATEGORIES & COLORS
// ============================================
export const CATEGORIES = ['Food', 'Transport', 'Housing', 'Entertainment', 'Healthcare', 'Shopping', 'Utilities', 'Investment', 'Other'];

export const CATEGORY_COLORS = {
  Food: '#ef4444',
  Transport: '#3b82f6',
  Housing: '#a855f7',
  Entertainment: '#ec4899',
  Healthcare: '#14b8a6',
  Shopping: '#f97316',
  Utilities: '#eab308',
  Investment: '#00d4a8',
  Other: '#94a3b8',
};

export const PAYMENT_MODES = ['UPI', 'Card', 'Cash', 'NetBanking'];

// ============================================
// 6-MONTH SPENDING TREND (mock)
// ============================================
export const MONTHLY_TREND = [
  { month: 'Nov', Food: 8200, Transport: 3100, Housing: 18500, Entertainment: 2800, Healthcare: 1900, Shopping: 4200, Investment: 8200 },
  { month: 'Dec', Food: 9500, Transport: 2800, Housing: 18500, Entertainment: 4200, Healthcare: 1200, Shopping: 7800, Investment: 8200 },
  { month: 'Jan', Food: 7800, Transport: 3400, Housing: 18500, Entertainment: 2100, Healthcare: 2500, Shopping: 3100, Investment: 8200 },
  { month: 'Feb', Food: 8600, Transport: 2900, Housing: 18500, Entertainment: 3500, Healthcare: 1800, Shopping: 5400, Investment: 8200 },
  { month: 'Mar', Food: 9100, Transport: 3200, Housing: 18500, Entertainment: 3800, Healthcare: 2200, Shopping: 4800, Investment: 13200 },
  { month: 'Apr', Food: 8400, Transport: 3000, Housing: 18500, Entertainment: 3200, Healthcare: 2100, Shopping: 3600, Investment: 8200 },
];
