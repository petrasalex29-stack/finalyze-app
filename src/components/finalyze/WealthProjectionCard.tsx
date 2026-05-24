import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Sparkles } from "lucide-react";

const R = 0.08;
const N = 60; // months (5y)

function futureValue(monthly: number) {
  const r = R / 12;
  return monthly * ((Math.pow(1 + r, N) - 1) / r);
}

export function WealthProjectionCard({ defaultMonthly = 400 }: { defaultMonthly?: number }) {
  const clamped = Math.min(Math.max(defaultMonthly, 50), 5000);
  const [monthly, setMonthly] = useState(clamped);
  const fv = useMemo(() => futureValue(monthly), [monthly]);
  const contributed = monthly * N;
  const interest = fv - contributed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass rounded-2xl p-6 relative overflow-hidden"
    >
      <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-neon/10 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold">Wealth Projection</h3>
            <p className="text-xs text-muted-foreground">5-year compound growth · 8% annual return</p>
          </div>
          <Sparkles className="h-5 w-5 text-neon" />
        </div>

        <div className="mt-6">
          <div className="flex items-end justify-between mb-3">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Monthly Idle Cash</span>
            <span className="font-display text-2xl font-semibold text-neon tabular-nums">
              €{monthly.toLocaleString()}
            </span>
          </div>
          <Slider
            value={[monthly]}
            onValueChange={(v) => setMonthly(v[0])}
            min={50}
            max={5000}
            step={10}
            className="[&_[role=slider]]:bg-neon [&_[role=slider]]:border-neon [&_[role=slider]]:shadow-[0_0_18px_oklch(0.88_0.28_142/0.6)]"
          />
          <div className="flex justify-between mt-2 text-[11px] text-muted-foreground tabular-nums">
            <span>€50</span><span>€5,000</span>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-neon/30 bg-neon/5 p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">5-Year Future Value</p>
          <p className="font-display text-4xl font-semibold text-neon neon-text-glow mt-1 tabular-nums">
            €{fv.toLocaleString("en-US", { maximumFractionDigits: 0 })}
          </p>
          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-neon/20">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Contributed</p>
              <p className="font-display text-base font-semibold tabular-nums">€{contributed.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Interest Earned</p>
              <p className="font-display text-base font-semibold text-neon tabular-nums">
                +€{interest.toLocaleString("en-US", { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
