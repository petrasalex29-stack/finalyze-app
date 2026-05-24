import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Loader2, Sparkles, TrendingUp, PieChart as PieIcon, LineChart as LineIcon } from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  institutionalStrategy, trajectoryFor,
  type RiskProfile, type Sector, type Strategy,
} from "@/lib/finalyze/mockData";
import { ExecutionLog } from "../ExecutionLog";

const STATUS_LINES = [
  "Connecting to Bloomberg Terminal feed...",
  "Running Algorithmic Analysis across global equities...",
  "Compiling Institutional Strategic Brief...",
];

const SECTORS: Sector[] = ["Tech & AI", "Global Energy", "Financials", "Broad Market"];

export function DigitalCFOTab({ idleCash }: { idleCash: number }) {
  const [risk, setRisk] = useState<RiskProfile>("Aggressive");
  const [sector, setSector] = useState<Sector>("Tech & AI");
  const [loading, setLoading] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);
  const [strategy, setStrategy] = useState<Strategy | null>(null);

  useEffect(() => {
    if (!loading) return;
    setStatusIdx(0);
    const a = setTimeout(() => setStatusIdx(1), 700);
    const b = setTimeout(() => setStatusIdx(2), 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [loading]);

  const handleGenerate = () => {
    setLoading(true);
    setStrategy(null);
    setTimeout(() => {
      setStrategy(institutionalStrategy(risk, sector, idleCash));
      setLoading(false);
    }, 2000);
  };

  const trajectory = strategy ? trajectoryFor(risk, idleCash) : [];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-elevated rounded-2xl p-6 relative overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-neon/15 blur-3xl" />
        <div className="relative flex items-start gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-neon/15 text-neon neon-glow">
            <Brain className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold">Institutional Quant Advisory Engine</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Macro-driven allocations modeled on risk mandate, sector thesis, and €{idleCash.toLocaleString()} of deployable idle capital.
            </p>
          </div>
        </div>

        <div className="relative mt-6 grid gap-4 md:grid-cols-3 items-end">
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Risk Profile</label>
            <Select value={risk} onValueChange={(v) => setRisk(v as RiskProfile)}>
              <SelectTrigger className="mt-2 h-12 bg-panel-elevated border-border/60">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Conservative">Conservative · Capital preservation</SelectItem>
                <SelectItem value="Moderate">Moderate · Balanced growth</SelectItem>
                <SelectItem value="Aggressive">Aggressive · Maximum growth</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Preferred Sector Focus</label>
            <Select value={sector} onValueChange={(v) => setSector(v as Sector)}>
              <SelectTrigger className="mt-2 h-12 bg-panel-elevated border-border/60">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SECTORS.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="h-12 px-6 bg-neon text-primary-foreground hover:bg-neon/90 font-medium gap-2 neon-glow"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? "Analyzing..." : "Generate Strategy"}
          </Button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass rounded-2xl p-8 flex items-center gap-4"
          >
            <Loader2 className="h-6 w-6 text-neon animate-spin shrink-0" />
            <AnimatePresence mode="wait">
              <motion.p
                key={statusIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="text-sm text-foreground/80"
              >
                {STATUS_LINES[statusIdx]}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        )}

        {strategy && !loading && (
          <motion.div
            key="strategy"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="glass-elevated rounded-2xl p-7 relative overflow-hidden">
              <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-neon/15 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neon">
                  <TrendingUp className="h-3.5 w-3.5" /> CFO Strategic Brief · {sector}
                </div>
                <h3 className="font-display text-2xl font-semibold mt-2">
                  {risk} Mandate · €{idleCash.toLocaleString()} Deployable
                </h3>

                <div className="mt-5 rounded-xl border border-border/60 bg-panel/60 p-5">
                  <p className="text-xs uppercase tracking-wider text-neon mb-2">Macro Thesis</p>
                  <p className="text-sm leading-relaxed text-foreground/90">{strategy.macroThesis}</p>
                </div>

                <div className="mt-4 rounded-xl border border-neon/30 bg-neon/5 p-5">
                  <p className="text-xs uppercase tracking-wider text-neon mb-2">Precise Allocation</p>
                  <p className="font-display text-lg font-semibold tabular-nums">
                    {strategy.allocations.map((a) => `${a.pct}% ${a.ticker}`).join(" · ")}
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-border/60 bg-panel/60 p-5">
                  <p className="text-xs uppercase tracking-wider text-neon mb-2">Technical Reasoning</p>
                  <p className="text-sm leading-relaxed text-foreground/90">{strategy.technicalReasoning}</p>
                </div>

                <p className="mt-4 text-[10px] text-muted-foreground">
                  Informational only · Not financial advice · Past performance does not guarantee future results
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neon">
                  <PieIcon className="h-3.5 w-3.5" /> Portfolio Allocation
                </div>
                <h4 className="font-display text-lg font-semibold mt-2">Suggested Distribution</h4>
                <div className="h-64 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={strategy.allocations}
                        dataKey="pct"
                        nameKey="ticker"
                        innerRadius={60}
                        outerRadius={95}
                        paddingAngle={3}
                        stroke="oklch(0.16 0 0)"
                        strokeWidth={2}
                      >
                        {strategy.allocations.map((a) => (
                          <Cell key={a.ticker} fill={a.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: "oklch(0.16 0 0)",
                          border: "1px solid oklch(1 0 0 / 12%)",
                          borderRadius: 10,
                          fontSize: 12,
                        }}
                        formatter={(value: number, _n, p) => [`${value}%`, p.payload.ticker]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex flex-wrap gap-3 justify-center">
                  {strategy.allocations.map((a) => (
                    <div key={a.ticker} className="flex items-center gap-2 text-xs">
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: a.color }} />
                      <span className="font-medium">{a.ticker}</span>
                      <span className="text-muted-foreground tabular-nums">{a.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neon">
                  <LineIcon className="h-3.5 w-3.5" /> Risk / Return Trajectory
                </div>
                <h4 className="font-display text-lg font-semibold mt-2">5-Year Projected Growth · {risk}</h4>
                <div className="h-64 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trajectory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="100%" stopColor="#34f5a4" />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="transparent" />
                      <XAxis dataKey="year" stroke="oklch(0.65 0 0)" tickLine={false} axisLine={false} fontSize={11} />
                      <YAxis
                        stroke="oklch(0.65 0 0)"
                        tickLine={false}
                        axisLine={false}
                        fontSize={11}
                        tickFormatter={(v) => `€${(v / 1000).toFixed(1)}k`}
                        width={48}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "oklch(0.16 0 0)",
                          border: "1px solid oklch(1 0 0 / 12%)",
                          borderRadius: 10,
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`€${value.toLocaleString()}`, "Portfolio"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="url(#lineGrad)"
                        strokeWidth={3}
                        dot={{ fill: "#34f5a4", r: 4, strokeWidth: 0 }}
                        activeDot={{ r: 6, fill: "#34f5a4" }}
                        isAnimationActive
                        animationDuration={900}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[11px] text-muted-foreground mt-3 tabular-nums text-center">
                  Projected terminal value · €{trajectory[trajectory.length - 1]?.value.toLocaleString()} after 5 years
                </p>
              </div>
            </div>

            <ExecutionLog />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
