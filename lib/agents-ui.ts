import type { AvatarLook } from "@/components/AgentAvatar";

/** The agents of ITU Copilot: what the sidebar, the home page and the headers show. */
export type AgentCard = {
  id: "ask" | "meetings" | "reports";
  persona: string; // first name of the character
  name: string;
  short: string; // short name for the sidebar
  description: string;
  status: "live" | "soon";
  href: string;
  look: AvatarLook;
  tint: string; // light background behind the avatar
  bullets: string[];
  example: string;
};

export const AGENTS: AgentCard[] = [
  {
    id: "ask",
    persona: "Ada",
    name: "Ask ITU AI",
    short: "Answers with sources",
    description: "Answers questions from public ITU documents and cites every fact.",
    status: "live",
    href: "/ask",
    look: { tone: "#3b9be8", skin: "#f1c7a1", hair: "#2b1d16", accessory: "book", glasses: true },
    tint: "#e6f2fc",
    bullets: ["Sources grouped by document", "Links open the PDF at the right page", "Says so when the answer is not there"],
    example: "“What are the functions of the ITU Council?”",
  },
  {
    id: "meetings",
    persona: "Milo",
    name: "Meeting Assistant",
    short: "Decisions and actions",
    description: "Turns meeting notes or a Teams transcript into decisions and actions.",
    status: "live",
    href: "/meetings",
    look: { tone: "#14b8a6", skin: "#b07a52", hair: "#1a1210", accessory: "headset" },
    tint: "#dcf5f1",
    bullets: ["Who does what, by when", "“Not stated” instead of a guess", "Draft follow-up email, never sent alone"],
    example: "Paste notes → decisions, actions and an email",
  },
  {
    id: "reports",
    persona: "Rae",
    name: "Report Drafter",
    short: "Drafts with page refs",
    description: "Writes a first draft from one ITU document or your own PDF.",
    status: "live",
    href: "/reports",
    look: { tone: "#f59e0b", skin: "#e3b08a", hair: "#6b3a1f", accessory: "pen" },
    tint: "#fdf0d8",
    bullets: ["Executive summary, briefing note, key points", "English or French", "Every fact with its page (p. 12)"],
    example: "Constitution → a 1-page executive summary",
  },
];

export function agentById(id: AgentCard["id"]): AgentCard {
  return AGENTS.find((agent) => agent.id === id)!;
}

export const EXAMPLES = [
  { label: "Strategy", question: "What are the strategic goals of ITU for 2024-2027?" },
  { label: "Study groups", question: "What is the role of a rapporteur in ITU-T study groups?" },
  { label: "Governance", question: "What are the functions of the ITU Council?" },
  { label: "AI", question: "What is the AI for Good Global Summit?" },
];
