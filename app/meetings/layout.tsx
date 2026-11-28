import type { Metadata } from "next";

export const metadata: Metadata = { title: "ITU Copilot – Meeting Assistant" };

export default function MeetingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
