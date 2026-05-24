import { motion } from "framer-motion";
import { TrendingUp, ArrowUpRight } from "lucide-react";
import { netWorth } from "@/lib/finalyze/mockData";

export function NetWorthCard() {
  const formatted = netWorth.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-elevated relative overflow-hidden rounded-2xl p-8"
    >
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-neon/20 blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-neon pulse-dot" />
          Total Net Worth
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-display text-5xl md:text-6xl font-semibold text-foreground neon-text-glow">€{formatted}</span>
        </div>
        <div className="mt-3 flex items-center gap-4 text-sm">
          <span className="inline-flex items-center gap-1 rounded-full bg-neon/10 px-2.5 py-1 text-neon">
            <TrendingUp className="h-3.5 w-3.5" /> +4.82% this month
          </span>
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <ArrowUpRight className="h-3.5 w-3.5" /> +€1,340.20
          </span>
        </div>
      </div>
    </motion.div>
  );
}
