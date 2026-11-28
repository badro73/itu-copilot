/** Agents shown in the sidebar. "href" is the page of a live agent. */
export type AgentCard = {
  id: string;
  name: string;
  description: string;
  status: "live" | "soon";
  href?: string;
};

export const AGENTS: AgentCard[] = [
  {
    id: "ask",
    name: "Ask ITU AI",
    description: "Answers from public ITU documents, with sources.",
    status: "live",
    href: "/",
  },
  {
    id: "meetings",
    name: "Meeting Assistant",
    description: "Turns meeting notes into decisions and actions.",
    status: "live",
    href: "/meetings",
  },
  {
    id: "reports",
    name: "Report Drafter",
    description: "Summarises documents and drafts reports.",
    status: "live",
    href: "/reports",
  },
];

export const EXAMPLES = [
  { label: "Strategy", question: "What are the strategic goals of ITU for 2024-2027?" },
  { label: "Study groups", question: "What is the role of a rapporteur in ITU-T study groups?" },
  { label: "Governance", question: "What are the functions of the ITU Council?" },
  { label: "AI", question: "What is the AI for Good Global Summit?" },
];
