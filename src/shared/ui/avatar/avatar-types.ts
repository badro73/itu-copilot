export type Accessory = "book" | "headset" | "pen" | "none";
export type Mood = "wave" | "idle" | "thinking";

export type AvatarLook = {
  tone: string;
  skin: string;
  hair: string;
  accessory: Accessory;
  glasses?: boolean;
};

export const INK = "#16202e";

export type Animate = (className: string) => string | undefined;
