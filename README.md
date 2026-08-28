# 💰 Financial Advisor & Expense Manager

> AI-powered smart wealth management platform for Indian users — featuring multi-provider AI integration, real-time expense tracking, budget planning, investment guidance, and personalized financial reports.

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![AI Powered](https://img.shields.io/badge/AI-Multi_Provider-00d4a8?style=for-the-badge&logo=openai&logoColor=white)

---

## 🌟 Features

### 📊 Dashboard
- Real-time **financial health score** with animated circular gauge
- Monthly spend, savings rate, and budget utilization KPIs
- 6-month spending trend (Area Chart) across categories
- Category-wise pie chart breakdown
- Recent transactions table with status badges
- Daily **Guru Tips** from Warren Buffett, Robert Kiyosaki & Ramit Sethi

### 🧾 Expense Tracker
- **Manual Entry** — Add transactions with date, merchant, category, amount, payment mode & notes
- **AI-Powered SMS Parser** — Paste bank/UPI SMS messages and auto-extract transaction data using AI
- Sortable & filterable transaction table
- Running total of all tracked expenses
- Supports 9 categories: Food, Transport, Housing, Entertainment, Healthcare, Shopping, Utilities, Investment, Other
- 4 payment modes: UPI, Card, Cash, NetBanking

### 🤖 AI Financial Advisor (Chat)
- Interactive chat interface with financial AI assistant
- Combines wisdom from **Warren Buffett**, **Robert Kiyosaki**, and **Ramit Sethi**
- Specialized in Indian financial products: PPF, ELSS, SIP, NPS, FD, NSC, Sukanya Samriddhi
- Tax optimization guidance (80C, HRA, old vs new regime)
- Quick prompt chips for common queries
- Expandable Guru Philosophy sidebar cards
- Typing indicator with animated dots

### 📋 Budget Planner
- **50/30/20 Rule** adapted for Indian context
- Adjustable monthly income with auto-calculated splits (Needs / Wants / Savings)
- Per-category budget vs actual progress bars with color-coded thresholds
- Editable budget limits per category
- Actual vs Recommended bar chart comparison
- AI-powered personalized budget recommendations

### 📈 Investment Guide
- **10 Indian Investment Products** comparison table (PPF, ELSS, NPS, SIP, FD, NSC, Sukanya, RD, Gold ETF, Stocks)
- Min investment, returns, lock-in period, tax benefits, and risk level
- **SIP Calculator** with interactive range sliders
  - Monthly amount, expected return rate, and duration
  - Real-time invested vs maturity value area chart
  - Results: Total Invested, Estimated Returns, Maturity Value
- Guru Philosophy cards with investment principles

### 📑 Reports & Analytics
- Month-wise filtering with dropdown selector
- 4 KPIs: Total Spent, Avg Daily, Largest Expense, Top Category
- **4 interactive charts:**
  - Weekly Category Spend (Stacked Bar)
  - Daily Spend Trend (Line)
  - Payment Mode Distribution (Donut Pie)
  - Top 5 Merchants (Horizontal Bar)
- **AI Financial Report** generator — personalized spending analysis with actionable recommendations

---

## 🧠 Multi-Provider AI Integration

The app supports **3 AI providers** with automatic detection and seamless routing:

| Provider | Model | Key Prefix | Get API Key |
|----------|-------|------------|-------------|
| 🔷 **Google Gemini** | `gemini-2.0-flash` | `AIza...` | [aistudio.google.com](https://aistudio.google.com) |
| 🟢 **OpenAI** | `gpt-4o-mini` | `sk-...` | [platform.openai.com](https://platform.openai.com/api-keys) |
| 🟣 **Anthropic** | `claude-sonnet-4-20250514` | `sk-ant-...` | [console.anthropic.com](https://console.anthropic.com) |

- **Auto-detection**: Automatically detects the AI provider from the API key prefix
- **Manual selection**: Choose your preferred provider via the unlock modal
- **Graceful error handling**: Friendly error messages for invalid keys, rate limits, quota issues
- **No persistence**: API keys are stored in memory only — never saved to disk

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18.3 (Hooks, useReducer) |
| **Build Tool** | Vite 6.0 |
| **Styling** | Tailwind CSS 3.4 + Custom CSS |
| **Charts** | Recharts (Area, Bar, Pie, Line) |
| **Icons** | Lucide React |
| **Typography** | Google Fonts (DM Serif Display, Inter, JetBrains Mono) |
| **AI APIs** | Google Gemini, OpenAI, Anthropic (direct browser calls) |

---

## 🎨 Design System

- **Dark Finance Aesthetic** — luxury navy/emerald/gold palette
- **Glassmorphism cards** with backdrop blur and subtle borders
- **Grain texture overlay** for premium feel
- **Staggered entrance animations** (fade-in-up, scale-in, slide-left)
- **Animated counters** for KPI values
- **Circular gauge** for health score with SVG animation
- **Collapsible sidebar** with hover-expand and active indicators
- **Custom scrollbars**, styled range sliders, and select dropdowns
- **Responsive layout** with grid-based composition

---

## 📁 Project Structure

```
├── index.html                  # Entry HTML with SEO meta tags & Google Fonts
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration (port 5173, auto-open)
├── tailwind.config.js          # Tailwind theme (navy, emerald, gold + fonts)
├── postcss.config.js           # PostCSS with Tailwind & Autoprefixer
├── public/
│   └── vite.svg                # Favicon
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Main app (sidebar, routing, modal, toast, shared components)
    ├── data.js                 # Mock transactions, system prompts, investment products, constants
    ├── helpers.js              # Utility functions, AI provider routing, API call handlers
    ├── index.css               # Global styles, animations, glassmorphism, Recharts overrides
    └── tabs/
        ├── Dashboard.jsx       # Overview with KPIs, charts, transactions, guru tip
        ├── ExpenseTracker.jsx  # Manual entry + AI SMS parser + filterable table
        ├── FinancialAdvisor.jsx# AI chat interface with markdown rendering
        ├── BudgetPlanner.jsx   # 50/30/20 rule, progress bars, AI advice
        ├── InvestmentGuide.jsx # Product table, SIP calculator, guru cards
        └── Reports.jsx        # Monthly analytics, 4 charts, AI report generator
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone <https://github.com/Surajdevamane/Financial-advisor-expense-manager.gitl>
cd <project-directory>

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open automatically at **http://localhost:5173**.

### Build for Production

```bash
npm run build
npm run preview    # Preview the production build
```

---

## 🔑 Using AI Features

1. On first launch, the **API Key Modal** will appear
2. Choose your AI provider (Gemini, OpenAI, or Anthropic)
3. Paste your API key — it's auto-detected by prefix
4. Click **Unlock** to enable AI features
5. You can also click **Skip for Now** to use the app without AI

### AI-Powered Features:
- 🤖 **AI Advisor Chat** — Ask financial questions, get personalized advice
- 📱 **SMS Parser** — Paste bank SMS → AI extracts transaction data
- 📋 **Budget Advice** — AI analyses your budget and suggests improvements
- 📑 **Financial Reports** — AI generates spending analysis with recommendations

> **Note:** Google Gemini offers a **free tier** — get your key at [aistudio.google.com](https://aistudio.google.com)

---

## 📊 Mock Data

The app comes preloaded with **30 realistic Indian transactions** spanning ~2 months, including:
- Food delivery (Swiggy, Zomato, BigBasket)
- Transport (Ola, Uber, Rapido, Metro)
- Bills (BESCOM, Jio, ACT Fibernet)
- Subscriptions (Netflix, Amazon Prime)
- Investments (Zerodha SIP, LIC Premium)
- Shopping (Amazon, Myntra, Croma)
- Healthcare (Apollo, Cult.fit, Practo)
- Housing (HDFC EMI)

---

## 🙏 Financial Gurus

The app draws wisdom from three legendary financial thinkers:

| Guru | Philosophy | Key Principle |
|------|-----------|---------------|
| 🎩 **Warren Buffett** | Value Investing | Buy wonderful companies at fair prices |
| 📘 **Robert Kiyosaki** | Assets vs Liabilities | Build assets that generate income |
| ⚡ **Ramit Sethi** | Conscious Spending | Automate savings & investments |

---

## 📝 License

This project is private and proprietary.

---

<div align="center">

**Built with ❤️ for smarter financial decisions**

*Track B — Financial Advisor & Expense Manager*

</div>
