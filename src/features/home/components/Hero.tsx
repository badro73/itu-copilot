import { AgentStage } from "./AgentStage";
import { HeroText } from "./HeroText";
import { HomeNav } from "./HomeNav";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-900 px-6 pb-16 text-white">
      <div aria-hidden className="absolute -right-40 -top-52 h-[760px] w-[760px] rounded-full border border-white/10" />
      <div aria-hidden className="absolute -right-10 -top-20 h-[520px] w-[520px] rounded-full border border-white/10" />
      <div className="relative mx-auto max-w-6xl">
        <HomeNav />
        <div className="flex flex-wrap items-center gap-12 pt-8">
          <HeroText />
          <AgentStage />
        </div>
      </div>
    </section>
  );
}
