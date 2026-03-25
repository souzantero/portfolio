import type { ReactNode } from "react";

export interface PostMeta {
  slug: string;
  title: { pt: string; en: string };
  summary: { pt: string; en: string };
  date: string;
  tags: string[];
  content: { pt: () => ReactNode; en: () => ReactNode };
}
