export const AGENT_IDS = ["ask", "meetings", "reports"] as const;

export type AgentId = (typeof AGENT_IDS)[number];
