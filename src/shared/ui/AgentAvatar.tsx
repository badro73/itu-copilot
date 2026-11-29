import { AvatarAccessory } from "./avatar/AvatarAccessory";
import { AvatarBody, WavingArm } from "./avatar/AvatarBody";
import { AvatarFace, ThinkingBubble } from "./avatar/AvatarFace";
import type { Animate, AvatarLook, Mood } from "./avatar/avatar-types";

export type { Accessory, AvatarLook, Mood } from "./avatar/avatar-types";

type Props = AvatarLook & {
  mood?: Mood;
  size?: number;
  animate?: boolean;
  label?: string;
  className?: string;
};

export function AgentAvatar({ mood = "idle", size = 160, animate = true, label, className, ...look }: Props) {
  const animation: Animate = (name) => (animate ? name : undefined);
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <svg viewBox="0 0 200 220" width={size} height={Math.round(size * 1.1)} className={className} {...a11y}>
      <circle className={animation("ag-aura")} cx="100" cy="118" r="90" fill={look.tone} opacity="0.2" />
      <g className={animation("ag-float")}>
        {mood === "wave" && <WavingArm tone={look.tone} skin={look.skin} animate={animation} />}
        <AvatarBody tone={look.tone} skin={look.skin} hair={look.hair} />
        <AvatarFace mood={mood} glasses={Boolean(look.glasses)} animate={animation} />
        <AvatarAccessory accessory={look.accessory} tone={look.tone} />
        {mood === "thinking" && <ThinkingBubble tone={look.tone} animate={animation} />}
      </g>
    </svg>
  );
}
