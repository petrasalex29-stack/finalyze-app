import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Onboarding, type OnboardingResult } from "./Onboarding";
import { Dashboard, type UserProfile } from "./Dashboard";

export function FinAlyzeApp() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  return (
    <AnimatePresence mode="wait">
      {!profile ? (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Onboarding onComplete={(r: OnboardingResult) => setProfile(r)} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Dashboard profile={profile} onSignOut={() => setProfile(null)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
