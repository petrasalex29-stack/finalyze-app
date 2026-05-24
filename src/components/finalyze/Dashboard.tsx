import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar, MobileTabs } from "./Sidebar";
import { AlertsBell } from "./AlertsBell";
import { OverviewTab } from "./tabs/OverviewTab";
import { CashFlowTab } from "./tabs/CashFlowTab";
import { DigitalCFOTab } from "./tabs/DigitalCFOTab";

export type TabKey = "overview" | "cashflow" | "cfo";

export type UserProfile = {
  firstName: string;
  income: number;
  expenses: number;
  idleCash: number;
};

const titles: Record<TabKey, { title: (n: string) => string; subtitle: string }> = {
  overview: { title: (n) => `Welcome, ${n}`, subtitle: "Your real-time financial overview" },
  cashflow: { title: () => "Cash Flow", subtitle: "Auto-categorized transactions & idle cash detection" },
  cfo: { title: () => "Digital CFO", subtitle: "Institutional quant advisory engine" },
};

export function Dashboard({ profile, onSignOut }: { profile: UserProfile; onSignOut: () => void }) {
  const [tab, setTab] = useState<TabKey>("overview");
  const meta = titles[tab];

  return (
    <div className="min-h-screen flex w-full bg-background text-foreground">
      <Sidebar active={tab} onChange={setTab} firstName={profile.firstName} onSignOut={onSignOut} />
      <div className="flex-1 flex flex-col min-w-0">
        <MobileTabs active={tab} onChange={setTab} />
        <header className="px-6 md:px-10 pt-8 pb-2 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-neon">FinAlyze</p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold mt-2">{meta.title(profile.firstName)}</h1>
            <p className="text-sm text-muted-foreground mt-1">{meta.subtitle}</p>
          </div>
          <AlertsBell />
        </header>
        <main className="flex-1 px-6 md:px-10 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {tab === "overview" && <OverviewTab profile={profile} />}
              {tab === "cashflow" && <CashFlowTab idleCash={profile.idleCash} />}
              {tab === "cfo" && <DigitalCFOTab idleCash={profile.idleCash} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
