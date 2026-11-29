"use client";

import { useEffect, useRef } from "react";

export function useScrollToEnd<Element extends HTMLElement>(content: unknown, status: unknown) {
  const ref = useRef<Element>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [content, status]);
  return ref;
}
