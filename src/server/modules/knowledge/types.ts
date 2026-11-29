export type PageText = { page: number | null; text: string };

export type Chunk = { page: number | null; content: string };

export type SourceDocument = { file: string; title: string; url: string };

export type Passage = {
  id: number;
  title: string;
  url: string;
  page: number | null;
  content: string;
  score: number;
};

export type { DocumentInfo } from "@/shared/knowledge/document-info";

export type DocumentPages = { url: string; pages: PageText[] };
