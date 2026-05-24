import { createFileRoute } from "@tanstack/react-router";
import { FinAlyzeApp } from "@/components/finalyze/FinAlyzeApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FinAlyze — Your Personal Digital CFO" },
      { name: "description", content: "Premium personal finance dashboard with live Open Banking sync, AI-driven market advisory, and real Excel exports." },
      { property: "og:title", content: "FinAlyze — Your Personal Digital CFO" },
      { property: "og:description", content: "Premium personal finance dashboard with live Open Banking sync and AI market advisory." },
    ],
  }),
  component: FinAlyzeApp,
});
