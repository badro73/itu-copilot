/**
 * Animated agent character (original flat illustration, pure SVG).
 * It floats, blinks, can wave or "think". Animations are CSS (app/globals.css)
 * and stop when the user asks for reduced motion.
 */
export type Accessory = "book" | "headset" | "pen" | "none";
export type Mood = "wave" | "idle" | "thinking";

export type AvatarLook = {
  tone: string; // main colour of the agent
  skin: string;
  hair: string;
  accessory: Accessory;
  glasses?: boolean;
};

type Props = AvatarLook & {
  mood?: Mood;
  size?: number; // width in px (height = 1.1 × width)
  animate?: boolean;
  label?: string; // accessible name; leave empty when the name is written next to it
  className?: string;
};

const INK = "#16202e";

export function AgentAvatar({
  tone,
  skin,
  hair,
  accessory,
  glasses = false,
  mood = "idle",
  size = 160,
  animate = true,
  label,
  className,
}: Props) {
  const anim = (name: string) => (animate ? name : undefined);
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <svg
      viewBox="0 0 200 220"
      width={size}
      height={Math.round(size * 1.1)}
      className={className}
      {...a11y}
    >
      <circle className={anim("ag-aura")} cx="100" cy="118" r="90" fill={tone} opacity="0.2" />
      <g className={anim("ag-float")}>
        {mood === "wave" && (
          <g className={anim("ag-wave")}>
            <path d="M150 186 C160 166 166 150 170 132" stroke={tone} strokeWidth="17" strokeLinecap="round" fill="none" />
            <circle cx="171" cy="125" r="11" fill={skin} />
          </g>
        )}
        {/* body, collar, neck, ears, head, hair */}
        <path d="M36 220 C36 170 62 146 100 146 C138 146 164 170 164 220 Z" fill={tone} />
        <path d="M84 149 L100 168 L116 149" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="89" y="126" width="22" height="24" rx="9" fill={skin} />
        <circle cx="61" cy="100" r="8" fill={skin} />
        <circle cx="139" cy="100" r="8" fill={skin} />
        <circle cx="100" cy="96" r="40" fill={skin} />
        <path d="M59 96 C56 62 78 46 102 46 C128 46 146 64 141 94 C134 76 118 69 100 71 C84 73 70 80 59 96 Z" fill={hair} />

        {/* face */}
        <g className={anim("ag-blink")}>
          <ellipse cx="86" cy="101" rx="4.6" ry="5.6" fill={INK} />
          <ellipse cx="114" cy="101" rx="4.6" ry="5.6" fill={INK} />
        </g>
        {glasses && (
          <g fill="none" stroke={INK} strokeWidth="3">
            <circle cx="86" cy="101" r="11" />
            <circle cx="114" cy="101" r="11" />
            <path d="M97 100 Q100 97 103 100" />
          </g>
        )}
        <circle cx="76" cy="114" r="5.5" fill="#f08a7e" opacity="0.35" />
        <circle cx="124" cy="114" r="5.5" fill="#f08a7e" opacity="0.35" />
        {mood === "thinking" ? (
          <path d="M93 120 Q100 116 107 119" stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M88 116 Q100 128 112 116" stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round" />
        )}

        {/* accessory: what each agent works with */}
        {accessory === "headset" && (
          <g>
            <path d="M58 100 C58 56 142 56 142 100" stroke={INK} strokeWidth="6" fill="none" />
            <rect x="49" y="90" width="12" height="22" rx="5" fill={INK} />
            <rect x="139" y="90" width="12" height="22" rx="5" fill={INK} />
            <path d="M55 112 Q60 132 84 130" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="87" cy="130" r="4.5" fill={INK} />
          </g>
        )}
        {accessory === "book" && (
          <g>
            <path d="M64 178 L100 184 L100 216 L64 210 Z" fill="#fff" />
            <path d="M136 178 L100 184 L100 216 L136 210 Z" fill="#eef4fb" />
            <path d="M72 188 L92 191 M72 196 L92 199 M108 191 L128 188 M108 199 L128 196" stroke={tone} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {accessory === "pen" && (
          <g>
            <rect x="104" y="166" width="46" height="54" rx="5" fill="#fff" />
            <path d="M113 180 H141 M113 189 H141 M113 198 H132" stroke={tone} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M66 214 L92 172" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <path d="M92 172 L96 164" stroke={tone} strokeWidth="7" strokeLinecap="round" />
          </g>
        )}

        {/* thinking bubble with animated dots */}
        {mood === "thinking" && (
          <g>
            <circle cx="140" cy="58" r="5" fill="#fff" />
            <circle cx="150" cy="44" r="3" fill="#fff" />
            <rect x="140" y="10" width="56" height="30" rx="15" fill="#fff" />
            <circle className={anim("ag-dot")} cx="156" cy="25" r="4" fill={tone} />
            <circle className={anim("ag-dot ag-d2")} cx="168" cy="25" r="4" fill={tone} />
            <circle className={anim("ag-dot ag-d3")} cx="180" cy="25" r="4" fill={tone} />
          </g>
        )}
      </g>
    </svg>
  );
}
