"use client";

import { useCallback, useEffect, useEffectEvent, useRef } from "react";
import type { AgentId } from "@/shared/agents/agent-ids";
import type { Conversation } from "@/shared/history/history-types";
import { loadConversation, newConversationId, saveConversation } from "../api/history-api";
import { useConversationUrl } from "./useConversationUrl";

type SaveOptions = { asNewItem?: boolean };

export function useSavedConversation<Data>(agent: AgentId, onOpen: (conversation: Conversation<Data>) => void) {
  const { openId, show, clear } = useConversationUrl();
  const currentId = useRef("");
  const open = useEffectEvent(onOpen);

  useEffect(() => {
    if (!openId || openId === currentId.current) return;
    currentId.current = openId;
    loadConversation<Data>(openId).then((conversation) => conversation && open(conversation));
  }, [openId]);

  const save = useCallback(
    (title: string, data: Data, { asNewItem = false }: SaveOptions = {}) => {
      if (asNewItem || !currentId.current) currentId.current = newConversationId();
      saveConversation(currentId.current, agent, title, data);
      show(currentId.current);
    },
    [agent, show],
  );

  const reset = useCallback(() => {
    currentId.current = "";
    clear();
  }, [clear]);

  return { save, reset };
}
