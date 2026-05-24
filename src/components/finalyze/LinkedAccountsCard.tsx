import { motion } from "framer-motion";
import { Radio } from "lucide-react";
import { accounts } from "@/lib/finalyze/mockData";

export function LinkedAccountsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Linked Accounts</h3>
        <div className="flex items-center gap-2 rounded-full bg-neon/10 px-3 py-1.5 text-xs text-neon">
          <span className="h-2 w-2 rounded-full bg-neon pulse-dot" />
          Syncing live via Open Banking
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {accounts.map((a) => (
          <div key={a.id} className="flex items-center justify-between rounded-xl border border-border/60 bg-panel-elevated/60 p-3.5">
            <div className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-lg font-display text-sm font-semibold"
                style={{ backgroundColor: `${a.color}22`, color: a.color }}
              >
                {a.initials}
              </div>
              <div>
                <p className="text-sm font-medium">{a.name}</p>
                <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Radio className="h-3 w-3 text-neon" /> Connected • PSD2
                </p>
              </div>
            </div>
            <p className="font-display text-base font-semibold tabular-nums">
              €{a.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
