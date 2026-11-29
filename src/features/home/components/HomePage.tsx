import { AgentCards } from "./AgentCards";
import { Hero } from "./Hero";
import { TrustSection } from "./TrustSection";

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      <Hero />
      <AgentCards />
      <TrustSection />
    </div>
  );
}
