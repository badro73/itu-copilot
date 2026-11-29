import { type Animate, INK, type Mood } from "./avatar-types";
import { Glasses } from "./AvatarBody";

const SMILE = "M88 116 Q100 128 112 116";
const PONDER = "M93 120 Q100 116 107 119";

type Props = { mood: Mood; glasses: boolean; animate: Animate };

export function AvatarFace({ mood, glasses, animate }: Props) {
  return (
    <>
      <g className={animate("ag-blink")}>
        <ellipse cx="86" cy="101" rx="4.6" ry="5.6" fill={INK} />
        <ellipse cx="114" cy="101" rx="4.6" ry="5.6" fill={INK} />
      </g>
      {glasses && <Glasses />}
      <circle cx="76" cy="114" r="5.5" fill="#f08a7e" opacity="0.35" />
      <circle cx="124" cy="114" r="5.5" fill="#f08a7e" opacity="0.35" />
      <path d={mood === "thinking" ? PONDER : SMILE} stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round" />
    </>
  );
}

export function ThinkingBubble({ tone, animate }: { tone: string; animate: Animate }) {
  return (
    <g>
      <circle cx="140" cy="58" r="5" fill="#fff" />
      <circle cx="150" cy="44" r="3" fill="#fff" />
      <rect x="140" y="10" width="56" height="30" rx="15" fill="#fff" />
      <circle className={animate("ag-dot")} cx="156" cy="25" r="4" fill={tone} />
      <circle className={animate("ag-dot ag-d2")} cx="168" cy="25" r="4" fill={tone} />
      <circle className={animate("ag-dot ag-d3")} cx="180" cy="25" r="4" fill={tone} />
    </g>
  );
}
