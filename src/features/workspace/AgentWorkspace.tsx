"use client";

import type { ReactNode } from "react";
import type { AgentId } from "@/shared/agents/agent-ids";
import { AgentHeader } from "@/shared/ui/AgentHeader";
import { Sidebar } from "@/shared/ui/Sidebar";
import { HistoryList } from "../history/components/HistoryList";

type Props = {
  agentId: AgentId;
  subtitle: string;
  newLabel: string;
  onNew: () => void;
  children: ReactNode;
  footer?: ReactNode;
};

export function AgentWorkspace({ agentId, subtitle, newLabel, onNew, children, footer }: Props) {
  return (
    <div className="flex h-screen">
      <Sidebar onNew={onNew} newLabel={newLabel} history={<HistoryList />} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AgentHeader agentId={agentId} subtitle={subtitle} />
        <main className="flex-1 overflow-y-auto">{children}</main>
        {footer}
      </div>
    </div>
  );
}
