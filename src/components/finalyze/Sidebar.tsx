import { LayoutDashboard, ArrowLeftRight, Brain, Sparkles, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import type { TabKey } from "./Dashboard";

const tabs: { key: TabKey; label: string; icon: typeof LayoutDashboard; hint: string }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard, hint: "Command Center" },
  { key: "cashflow", label: "Cash Flow", icon: ArrowLeftRight, hint: "Spreadsheet Killer" },
  { key: "cfo", label: "Digital CFO", icon: Brain, hint: "Market Advisory" },
];

export function Sidebar({
  active,
  onChange,
  firstName,
  onSignOut,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
  firstName: string;
  onSignOut: () => void;
}) {
  const initials = firstName
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "F";

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col gap-8 border-r border-border/60 bg-sidebar/80 backdrop-blur-xl px-5 py-7">
      <div className="flex items-center gap-2">
        <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-neon/10 neon-glow">
          <Sparkles className="h-5 w-5 text-neon" />
        </div>
        <div>
          <p className="font-display text-lg font-semibold leading-none">FinAlyze</p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-1">Personal Digital CFO</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1.5">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.key;
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className="relative flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-white/[0.03]"
            >
              {isActive && (
                <motion.div
                  layoutId="active-tab-bg"
                  className="absolute inset-0 rounded-xl bg-neon/10 ring-1 ring-neon/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={`relative h-4.5 w-4.5 ${isActive ? "text-neon" : "text-muted-foreground"}`} />
              <div className="relative">
                <p className={`text-sm font-medium ${isActive ? "text-foreground" : "text-foreground/80"}`}>{t.label}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{t.hint}</p>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-border/60 bg-panel/60 p-4">
        <div className="flex items-center gap-3">
          <div className="relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-neon/30 to-neon/5 ring-1 ring-neon/40 font-display text-sm font-semibold text-neon neon-glow">
            {initials}
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-neon ring-2 ring-panel pulse-dot" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate">{firstName}</p>
            <p className="text-[10px] uppercase tracking-[0.15em] text-neon mt-0.5">Premium Account</p>
          </div>
        </div>
        <button
          onClick={onSignOut}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-border/60 bg-panel-elevated/60 px-3 py-2 text-xs font-medium text-foreground/80 hover:text-foreground hover:border-neon/40 hover:bg-neon/5 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </aside>
  );
}

export function MobileTabs({ active, onChange }: { active: TabKey; onChange: (k: TabKey) => void }) {
  return (
    <div className="md:hidden flex gap-2 overflow-x-auto px-4 py-3 border-b border-border/60 bg-sidebar/70 backdrop-blur">
      {tabs.map((t) => {
        const Icon = t.icon;
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs whitespace-nowrap transition-colors ${
              isActive ? "bg-neon/15 text-neon ring-1 ring-neon/40" : "bg-panel text-muted-foreground"
            }`}
          >
            <Icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        );
      })}
    </div>
  );
}
