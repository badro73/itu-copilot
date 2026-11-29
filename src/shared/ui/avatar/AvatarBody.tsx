import { type Animate, INK } from "./avatar-types";

type Props = { tone: string; skin: string; hair: string };

export function AvatarBody({ tone, skin, hair }: Props) {
  return (
    <>
      <path d="M36 220 C36 170 62 146 100 146 C138 146 164 170 164 220 Z" fill={tone} />
      <path d="M84 149 L100 168 L116 149" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="89" y="126" width="22" height="24" rx="9" fill={skin} />
      <circle cx="61" cy="100" r="8" fill={skin} />
      <circle cx="139" cy="100" r="8" fill={skin} />
      <circle cx="100" cy="96" r="40" fill={skin} />
      <path d="M59 96 C56 62 78 46 102 46 C128 46 146 64 141 94 C134 76 118 69 100 71 C84 73 70 80 59 96 Z" fill={hair} />
    </>
  );
}

export function WavingArm({ tone, skin, animate }: { tone: string; skin: string; animate: Animate }) {
  return (
    <g className={animate("ag-wave")}>
      <path d="M150 186 C160 166 166 150 170 132" stroke={tone} strokeWidth="17" strokeLinecap="round" fill="none" />
      <circle cx="171" cy="125" r="11" fill={skin} />
    </g>
  );
}

export function Glasses() {
  return (
    <g fill="none" stroke={INK} strokeWidth="3">
      <circle cx="86" cy="101" r="11" />
      <circle cx="114" cy="101" r="11" />
      <path d="M97 100 Q100 97 103 100" />
    </g>
  );
}
