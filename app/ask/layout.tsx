import type { Metadata } from "next";

export const metadata: Metadata = { title: "ITU Copilot – Ask ITU AI" };

export default function AskLayout({ children }: { children: React.ReactNode }) {
  return children;
}
