import { Coffee, Zap, ShoppingBag, Play, Car, TrendingUp, Utensils, Wifi, Dumbbell, CreditCard, type LucideIcon } from "lucide-react";

export type Account = {
  id: string;
  name: string;
  balance: number;
  color: string;
  initials: string;
};

export const accounts: Account[] = [
  { id: "revolut", name: "Revolut", balance: 8420.55, color: "#0666EB", initials: "R" },
  { id: "btransilvania", name: "Banca Transilvania", balance: 14230.10, color: "#FFD400", initials: "BT" },
  { id: "ing", name: "ING", balance: 5890.32, color: "#FF6200", initials: "ING" },
];

export const netWorth = accounts.reduce((s, a) => s + a.balance, 0);

export type Transaction = {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  date: string;
  icon: LucideIcon;
};

export const transactions: Transaction[] = [
  { id: "1", merchant: "Acme Corp Salary", category: "Income", amount: 3500, date: "2026-05-01", icon: TrendingUp },
  { id: "2", merchant: "Starbucks", category: "Lifestyle", amount: -6.40, date: "2026-05-22", icon: Coffee },
  { id: "3", merchant: "Enel Energie", category: "Utilities", amount: -84.20, date: "2026-05-20", icon: Zap },
  { id: "4", merchant: "Carrefour", category: "Groceries", amount: -142.85, date: "2026-05-19", icon: ShoppingBag },
  { id: "5", merchant: "Netflix", category: "Entertainment", amount: -12.99, date: "2026-05-18", icon: Play },
  { id: "6", merchant: "Uber", category: "Transport", amount: -18.50, date: "2026-05-17", icon: Car },
  { id: "7", merchant: "Restaurant Caru' cu Bere", category: "Dining", amount: -78.00, date: "2026-05-15", icon: Utensils },
  { id: "8", merchant: "Digi Internet", category: "Utilities", amount: -29.99, date: "2026-05-14", icon: Wifi },
  { id: "9", merchant: "World Class Gym", category: "Health", amount: -49.00, date: "2026-05-10", icon: Dumbbell },
  { id: "10", merchant: "Starbucks", category: "Lifestyle", amount: -5.80, date: "2026-05-08", icon: Coffee },
  { id: "11", merchant: "Apple iCloud", category: "Subscriptions", amount: -2.99, date: "2026-05-05", icon: CreditCard },
];

export type RiskProfile = "Conservative" | "Moderate" | "Aggressive";
export type Sector = "Tech & AI" | "Global Energy" | "Financials" | "Broad Market";

export type Allocation = { ticker: string; name: string; pct: number; color: string };
export type Strategy = {
  macroThesis: string;
  allocations: Allocation[];
  technicalReasoning: string;
};

const NEON_PALETTE = ["#34f5a4", "#22d3ee", "#a3e635", "#38bdf8"];

const SECTOR_TICKERS: Record<Sector, { ticker: string; name: string }[]> = {
  "Tech & AI": [
    { ticker: "NVDA", name: "Nvidia Corp." },
    { ticker: "MSFT", name: "Microsoft" },
    { ticker: "AVGO", name: "Broadcom Inc." },
  ],
  "Global Energy": [
    { ticker: "XOM", name: "Exxon Mobil" },
    { ticker: "CVX", name: "Chevron Corp." },
    { ticker: "SLB", name: "Schlumberger" },
  ],
  Financials: [
    { ticker: "JPM", name: "JPMorgan Chase" },
    { ticker: "BRK.B", name: "Berkshire Hathaway" },
    { ticker: "V", name: "Visa Inc." },
  ],
  "Broad Market": [
    { ticker: "VOO", name: "S&P 500 ETF" },
    { ticker: "QQQ", name: "Nasdaq-100 ETF" },
    { ticker: "VT", name: "Total World ETF" },
  ],
};

const MACRO_BY_SECTOR: Record<Sector, string> = {
  "Tech & AI":
    "Given the Fed's anticipated rate-cut cycle and a structural CapEx supercycle in AI infrastructure, mega-cap semiconductor and hyperscaler equities exhibit asymmetric upside through 2029. Earnings revisions remain skewed positive amid expanding gross margins.",
  "Global Energy":
    "Persistent geopolitical premium on Brent crude, OPEC+ supply discipline, and a multi-year underinvestment cycle in upstream capacity create a constructive backdrop for integrated supermajors. Real-asset exposure also hedges against sticky CPI prints.",
  Financials:
    "A steepening yield curve following the rate-pivot, combined with normalized net interest margins and resilient consumer credit, supports a re-rating of large-cap financials. Capital return programs should accelerate post-CCAR.",
  "Broad Market":
    "With the inflationary regime moderating and forward-looking PMIs stabilizing, broad index exposure captures mean-reverting risk premia while mitigating single-stock idiosyncratic drawdown. Diversification remains the only free lunch.",
};

const TECH_BY_SECTOR: Record<Sector, string> = {
  "Tech & AI":
    "Selected names trade at justified P/E ratio compression versus forward EPS growth of 25%+, with expanding free cash flow conversion and double-digit ROIC. Alpha potential is reinforced by accelerating data-center backlog and durable pricing power.",
  "Global Energy":
    "Integrated majors generate >15% FCF yield at $80 Brent, supporting buybacks and a covered ~4% dividend. Reserve replacement ratios above 100% and disciplined CapEx underpin terminal value. Beta to oil with limited downside convexity.",
  Financials:
    "Tangible book value growth, CET1 ratios well above regulatory minima, and 11–13x forward P/E imply meaningful re-rating potential. NIM expansion and operating leverage should drive double-digit EPS growth, generating alpha versus the broader index.",
  "Broad Market":
    "Index-level forward P/E sits near the 10-year median, with consensus EPS growth of ~10%. Low-cost beta exposure with minimal tracking error captures the equity risk premium efficiently — the optimal core sleeve.",
};

function weightsFor(risk: RiskProfile): number[] {
  if (risk === "Conservative") return [50, 30, 20];
  if (risk === "Moderate") return [45, 35, 20];
  return [60, 25, 15];
}

export function institutionalStrategy(risk: RiskProfile, sector: Sector, capital: number): Strategy {
  const tickers = SECTOR_TICKERS[sector];
  const weights = weightsFor(risk);
  const allocations: Allocation[] = tickers.map((t, i) => ({
    ...t,
    pct: weights[i],
    color: NEON_PALETTE[i % NEON_PALETTE.length],
  }));
  const lead = allocations[0];
  const macro = MACRO_BY_SECTOR[sector];
  const tech = TECH_BY_SECTOR[sector];
  const sizing = `Deploying €${capital.toLocaleString()} of idle capital with a ${risk.toLowerCase()} mandate, the model overweights ${lead.ticker} at ${lead.pct}% to capture concentrated alpha while maintaining sector-internal diversification.`;
  return {
    macroThesis: macro,
    allocations,
    technicalReasoning: `${tech} ${sizing}`,
  };
}

// 5-year projection trajectory by risk profile
export function trajectoryFor(risk: RiskProfile, capital: number) {
  const annual = risk === "Conservative" ? 0.05 : risk === "Moderate" ? 0.09 : 0.14;
  const vol = risk === "Conservative" ? 0.01 : risk === "Moderate" ? 0.04 : 0.09;
  const base = Math.max(capital, 50) * 12;
  const points = [];
  for (let y = 0; y <= 5; y++) {
    const wave = y === 0 ? 0 : Math.sin(y * 1.3) * vol;
    const value = base * Math.pow(1 + annual + wave, y);
    points.push({ year: `Y${y}`, value: Math.round(value) });
  }
  return points;
}
