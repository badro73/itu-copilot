"use client";

import type { HistoryItem } from "@/shared/history/history-types";
import { deleteConversation } from "../api/history-api";
import { useConversationUrl } from "../hooks/useConversationUrl";
import { useHistoryList } from "../hooks/useHistoryList";
import { HistoryLink } from "./HistoryLink";

function EmptyText({ children }: { children: string }) {
  return <p className="px-2 text-xs text-slate-400">{children}</p>;
}

export function HistoryList() {
  const items = useHistoryList();
  const { openId, clear } = useConversationUrl();

  async function remove(item: HistoryItem) {
    if (!window.confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    await deleteConversation(item.id);
    if (item.id === openId) clear();
  }

  return (
    <div className="mt-5">
      <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">History</p>
      {items === null && <EmptyText>Loading…</EmptyText>}
      {items?.length === 0 && <EmptyText>Nothing saved yet.</EmptyText>}
      {!!items?.length && (
        <ul className="space-y-0.5">
          {items.map((item) => (
            <HistoryLink key={item.id} item={item} active={item.id === openId} onDelete={remove} />
          ))}
        </ul>
      )}
    </div>
  );
}
