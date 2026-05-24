import { NetWorthCard } from "../NetWorthCard";
import { LinkedAccountsCard } from "../LinkedAccountsCard";
import { WealthProjectionCard } from "../WealthProjectionCard";
import { motion } from "framer-motion";
import { Wallet, TrendingUp } from "lucide-react";
import type { UserProfile } from "../Dashboard";

export function OverviewTab({ profile }: { profile: UserProfile }) {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-2 auto-rows-fr">
        <NetWorthCard />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-neon/10 blur-3xl" />
          <div className="relative flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Wallet className="h-3.5 w-3.5 text-neon" /> Monthly Idle Cash
          </div>
          <div className="relative mt-4">
            <p className="font-display text-5xl md:text-6xl font-semibold text-neon neon-text-glow tabular-nums leading-none">
              €{profile.idleCash.toLocaleString()}
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-neon/10 px-2.5 py-1 text-neon">
                <TrendingUp className="h-3.5 w-3.5" /> Deployable capital
              </span>
              <span className="text-muted-foreground tabular-nums">
                €{profile.income.toLocaleString()} − €{profile.expenses.toLocaleString()}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 auto-rows-fr">
        <LinkedAccountsCard />
        <WealthProjectionCard defaultMonthly={profile.idleCash} />
      </div>
    </div>
  );
}
