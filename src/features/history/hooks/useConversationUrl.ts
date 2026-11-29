"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

const PARAM = "c";

export function useConversationUrl() {
  const router = useRouter();
  const pathname = usePathname();
  const openId = useSearchParams().get(PARAM);

  const show = useCallback((id: string) => router.replace(`${pathname}?${PARAM}=${id}`), [router, pathname]);
  const clear = useCallback(() => router.replace(pathname), [router, pathname]);

  return { openId, show, clear };
}
