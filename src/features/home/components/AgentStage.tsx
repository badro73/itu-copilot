import Link from "next/link";
import { agentById, type AgentId } from "@/shared/agents/agents";
import { AgentAvatar, type Mood } from "@/shared/ui/AgentAvatar";

type StageSpot = { id: AgentId; mood: Mood; size: number; delay: string; lift?: string };

const SPOTS: StageSpot[] = [
  { id: "ask", mood: "wave", size: 180, delay: "0.1s" },
  { id: "meetings", mood: "idle", size: 210, delay: "0.25s", lift: "mb-4" },
  { id: "reports", mood: "thinking", size: 180, delay: "0.4s" },
];

function StageAgent({ id, mood, size, delay, lift = "" }: StageSpot) {
  const agent = agentById(id);
  return (
    <Link href={agent.href} className={`enter relative flex flex-col items-center ${lift}`} style={{ animationDelay: delay }}>
      <AgentAvatar {...agent.look} mood={mood} size={size} className="h-auto w-[27vw] sm:w-auto" />
      <span className="mt-1.5 rounded-full bg-white/10 px-3 py-1 text-center text-[11px] font-semibold sm:text-[13px]">
        {agent.persona} · {agent.name}
      </span>
    </Link>
  );
}

export function AgentStage() {
  return (
    <div className="relative flex h-[300px] min-w-0 flex-[1_1_480px] items-end justify-center gap-1 sm:h-[400px]">
      <div aria-hidden className="absolute inset-x-[6%] bottom-0 h-16 rounded-[50%] bg-white/5" />
      <div className="bubble absolute left-[4%] top-0 max-w-[220px] rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm leading-snug text-brand-900 shadow-xl sm:top-4">
        Hi! Ask me anything about the ITU Constitution.
      </div>
      {SPOTS.map((spot) => (
        <StageAgent key={spot.id} {...spot} />
      ))}
    </div>
  );
}
