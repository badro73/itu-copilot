import { type Accessory, INK } from "./avatar-types";

function Headset() {
  return (
    <g>
      <path d="M58 100 C58 56 142 56 142 100" stroke={INK} strokeWidth="6" fill="none" />
      <rect x="49" y="90" width="12" height="22" rx="5" fill={INK} />
      <rect x="139" y="90" width="12" height="22" rx="5" fill={INK} />
      <path d="M55 112 Q60 132 84 130" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="87" cy="130" r="4.5" fill={INK} />
    </g>
  );
}

function Book({ tone }: { tone: string }) {
  return (
    <g>
      <path d="M64 178 L100 184 L100 216 L64 210 Z" fill="#fff" />
      <path d="M136 178 L100 184 L100 216 L136 210 Z" fill="#eef4fb" />
      <path d="M72 188 L92 191 M72 196 L92 199 M108 191 L128 188 M108 199 L128 196" stroke={tone} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function PenAndPaper({ tone }: { tone: string }) {
  return (
    <g>
      <rect x="104" y="166" width="46" height="54" rx="5" fill="#fff" />
      <path d="M113 180 H141 M113 189 H141 M113 198 H132" stroke={tone} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M66 214 L92 172" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M92 172 L96 164" stroke={tone} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

export function AvatarAccessory({ accessory, tone }: { accessory: Accessory; tone: string }) {
  if (accessory === "headset") return <Headset />;
  if (accessory === "book") return <Book tone={tone} />;
  if (accessory === "pen") return <PenAndPaper tone={tone} />;
  return null;
}
