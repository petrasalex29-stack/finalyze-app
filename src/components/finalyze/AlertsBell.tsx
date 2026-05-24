import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, AlertTriangle, ShieldCheck, Activity } from "lucide-react";

type Alert = {
  id: string;
  icon: typeof AlertTriangle;
  tone: "warn" | "ok" | "info";
  title: string;
  body: string;
  time: string;
};

const ALERTS: Alert[] = [
  {
    id: "a1",
    icon: AlertTriangle,
    tone: "warn",
    title: "Variance Alert",
    body: "€1,050 transfer detected. Automated 4-eye validation protocol initiated.",
    time: "2m ago",
  },
  {
    id: "a2",
    icon: ShieldCheck,
    tone: "ok",
    title: "Compliance Check Passed",
    body: "PSD2 monthly reconciliation across 3 linked accounts — no anomalies.",
    time: "1h ago",
  },
  {
    id: "a3",
    icon: Activity,
    tone: "info",
    title: "Liquidity Threshold",
    body: "Idle cash buffer above target. Auto-deploy queued for next window.",
    time: "Today",
  },
];

const toneStyles: Record<Alert["tone"], string> = {
  warn: "text-amber-300 bg-amber-300/10 ring-amber-300/30",
  ok: "text-neon bg-neon/10 ring-neon/30",
  info: "text-cyan-300 bg-cyan-300/10 ring-cyan-300/30",
};

export function AlertsBell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-10 w-10 place-items-center rounded-xl border border-border/60 bg-panel/70 hover:bg-panel-elevated transition-colors"
        aria-label="Notifications"
      >
        <Bell className="h-4.5 w-4.5 text-foreground/80" />
        <span className="absolute -top-1 -right-1 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-neon px-1 text-[10px] font-bold text-primary-foreground neon-glow">
          {ALERTS.length}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute right-0 mt-2 w-[22rem] z-40 glass-elevated rounded-2xl border border-border/60 overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-4 border-b border-border/60 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-neon">CFO Alert Hub</p>
                  <p className="font-display text-base font-semibold mt-0.5">Automated Compliance</p>
                </div>
                <span className="text-[10px] text-muted-foreground">{ALERTS.length} active</span>
              </div>
              <ul className="divide-y divide-border/60 max-h-96 overflow-y-auto">
                {ALERTS.map((a) => {
                  const Icon = a.icon;
                  return (
                    <li key={a.id} className="px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                      <div className="flex gap-3">
                        <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ring-1 ${toneStyles[a.tone]}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-medium">{a.title}</p>
                            <span className="text-[10px] text-muted-foreground shrink-0">{a.time}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{a.body}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
