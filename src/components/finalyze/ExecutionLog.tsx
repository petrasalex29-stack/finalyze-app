import { motion } from "framer-motion";
import { Zap, CheckCircle2 } from "lucide-react";

type Exec = {
  ticker: string;
  name: string;
  price: string;
  belowPeak: string;
  time: string;
  qty: string;
};

const EXECUTIONS: Exec[] = [
  {
    ticker: "NVDA",
    name: "Nvidia Corp.",
    price: "€905.20",
    belowPeak: "1.8%",
    time: "Today · 15:42 CET",
    qty: "0.42 sh",
  },
  {
    ticker: "MSFT",
    name: "Microsoft",
    price: "€412.05",
    belowPeak: "0.9%",
    time: "Yesterday · 16:08 CET",
    qty: "0.97 sh",
  },
  {
    ticker: "AVGO",
    name: "Broadcom Inc.",
    price: "€1,684.30",
    belowPeak: "2.4%",
    time: "May 22 · 17:55 CET",
    qty: "0.24 sh",
  },
];

export function ExecutionLog() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neon">
            <Zap className="h-3.5 w-3.5" /> Intraday Execution Efficiency
          </div>
          <h4 className="font-display text-lg font-semibold mt-2">Never Buy at the Top — Execution Log</h4>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-neon/10 px-3 py-1.5 text-[11px] text-neon ring-1 ring-neon/30">
          <CheckCircle2 className="h-3.5 w-3.5" /> All trades optimized
        </span>
      </div>

      <ul className="mt-5 divide-y divide-border/60 rounded-xl border border-border/60 overflow-hidden">
        {EXECUTIONS.map((e) => (
          <li key={e.ticker} className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3.5 bg-panel-elevated/40">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-semibold">{e.ticker}</span>
                <span className="text-[11px] text-muted-foreground truncate">{e.name}</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Executed at <span className="text-foreground/90 tabular-nums">{e.price}</span> ·{" "}
                <span className="text-neon">Caught {e.belowPeak} below daily peak</span>
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-sm font-semibold tabular-nums">{e.qty}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{e.time}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="text-[10px] text-muted-foreground mt-3">
        Algorithmic execution monitors intraday volatility windows and routes orders during favorable liquidity dips.
      </p>
    </motion.div>
  );
}
