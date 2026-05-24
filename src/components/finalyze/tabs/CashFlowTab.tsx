import { motion } from "framer-motion";
import { Download, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { transactions } from "@/lib/finalyze/mockData";
import { exportBudgetToExcel } from "@/lib/finalyze/excelExport";

export function CashFlowTab({ idleCash }: { idleCash: number }) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div className="inline-flex items-center gap-3 rounded-2xl border border-neon/30 bg-neon/10 px-5 py-3 neon-glow">
          <Wallet className="h-5 w-5 text-neon" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-neon/90">Monthly Idle Cash Identified</p>
            <p className="font-display text-2xl font-semibold text-neon tabular-nums">€{idleCash.toLocaleString()}</p>
          </div>
        </div>

        <Button
          onClick={() => exportBudgetToExcel(idleCash)}
          className="bg-neon text-primary-foreground hover:bg-neon/90 font-medium gap-2 h-11 px-5 neon-glow"
        >
          <Download className="h-4 w-4" />
          Export Budget to Excel
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60">
          <h3 className="font-display text-lg font-semibold">Recent Transactions</h3>
          <span className="text-xs text-muted-foreground">{transactions.length} items · auto-categorized</span>
        </div>

        <ul className="divide-y divide-border/60">
          {transactions.map((t, i) => {
            const Icon = t.icon;
            const isIncome = t.amount > 0;
            return (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.025 }}
                className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${isIncome ? "bg-neon/15 text-neon" : "bg-white/5 text-foreground/80"}`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.merchant}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{t.category}</span>
                      <span className="text-[11px] text-muted-foreground">· {t.date}</span>
                    </div>
                  </div>
                </div>
                <p className={`font-display text-base font-semibold tabular-nums ${isIncome ? "text-neon" : "text-foreground"}`}>
                  {isIncome ? "+" : "−"}€{Math.abs(t.amount).toFixed(2)}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </div>
  );
}
