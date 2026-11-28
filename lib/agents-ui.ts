/** Agents shown in the sidebar. Only "Ask ITU AI" is live for now. */
export type AgentCard = {
  id: string;
  name: string;
  description: string;
  status: "live" | "soon";
};

export const AGENTS: AgentCard[] = [
  {
    id: "ask",
    name: "Ask ITU AI",
    description: "Answers from public ITU documents, with sources.",
    status: "live",
  },
  {
    id: "meetings",
    name: "Meeting Assistant",
    description: "Turns meeting notes into decisions and actions.",
    status: "soon",
  },
  {
    id: "reports",
    name: "Report Drafter",
    description: "Summarises documents and drafts reports.",
    status: "soon",
  },
];

export const EXAMPLES = [
  { label: "Strategy", question: "What are the strategic goals of ITU for 2024-2027?" },
  { label: "Study groups", question: "What is the role of a rapporteur in ITU-T study groups?" },
  { label: "Governance", question: "What are the functions of the ITU Council?" },
  { label: "AI", question: "What is the AI for Good Global Summit?" },
];
