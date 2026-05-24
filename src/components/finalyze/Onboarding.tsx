import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, User, Wallet, Receipt } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export type OnboardingResult = {
  firstName: string;
  income: number;
  expenses: number;
  idleCash: number;
};

export function Onboarding({ onComplete }: { onComplete: (r: OnboardingResult) => void }) {
  const [firstName, setFirstName] = useState("");
  const [income, setIncome] = useState("3500");
  const [expenses, setExpenses] = useState("2400");

  const inc = Number(income) || 0;
  const exp = Number(expenses) || 0;
  const idle = Math.max(0, inc - exp);
  const valid = firstName.trim().length > 0 && inc > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    onComplete({ firstName: firstName.trim(), income: inc, expenses: exp, idleCash: idle });
  };

  return (
    <div className="min-h-screen w-full grid place-items-center bg-background text-foreground px-6 py-12 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-neon/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-neon/10 blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-elevated relative w-full max-w-md rounded-3xl p-8 md:p-10"
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-neon/15 neon-glow">
            <Sparkles className="h-5 w-5 text-neon" />
          </div>
          <div>
            <p className="font-display text-base font-semibold leading-none">FinAlyze</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">Personal Digital CFO</p>
          </div>
        </div>

        <h1 className="font-display text-3xl font-semibold mt-7 leading-tight">Configure Your Digital CFO</h1>
        <p className="text-sm text-muted-foreground mt-2">
          A few details to calibrate your live financial command center.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Field icon={<User className="h-4 w-4" />} label="First Name">
            <Input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Alex"
              className="h-12 bg-panel-elevated border-border/60 text-base"
              autoFocus
            />
          </Field>

          <Field icon={<Wallet className="h-4 w-4" />} label="Estimated Monthly Income (€)">
            <Input
              type="number"
              inputMode="decimal"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="3500"
              className="h-12 bg-panel-elevated border-border/60 text-base tabular-nums"
            />
          </Field>

          <Field icon={<Receipt className="h-4 w-4" />} label="Estimated Monthly Fixed Expenses (€)">
            <Input
              type="number"
              inputMode="decimal"
              value={expenses}
              onChange={(e) => setExpenses(e.target.value)}
              placeholder="2400"
              className="h-12 bg-panel-elevated border-border/60 text-base tabular-nums"
            />
          </Field>

          <div className="rounded-xl border border-neon/30 bg-neon/5 p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Calculated Idle Cash</p>
              <p className="font-display text-2xl font-semibold text-neon tabular-nums mt-1">
                €{idle.toLocaleString()}
              </p>
            </div>
            <p className="text-[11px] text-muted-foreground max-w-[10rem] text-right leading-snug">
              Capital available for monthly investing
            </p>
          </div>

          <Button
            type="submit"
            disabled={!valid}
            className="w-full h-12 bg-neon text-primary-foreground hover:bg-neon/90 font-medium gap-2 neon-glow disabled:opacity-50 disabled:neon-glow-none"
          >
            Initialize Dashboard <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </motion.div>
    </div>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground flex items-center gap-1.5">
        <span className="text-neon">{icon}</span> {label}
      </Label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
