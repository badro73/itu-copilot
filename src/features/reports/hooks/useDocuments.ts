"use client";

import { useEffect, useState } from "react";
import type { DocumentInfo } from "@/shared/knowledge/document-info";

export function useDocuments() {
  const [documents, setDocuments] = useState<DocumentInfo[] | null>(null);

  useEffect(() => {
    fetch("/api/documents")
      .then((response) => (response.ok ? response.json() : []))
      .then(setDocuments)
      .catch(() => setDocuments([]));
  }, []);

  return documents;
}
