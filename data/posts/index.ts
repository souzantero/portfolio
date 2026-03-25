export type { PostMeta } from "./types";

import type { PostMeta } from "./types";
import { fromChatbotToRobustAgent } from "./from-chatbot-to-robust-agent";
import { whyAiAgentsFail } from "./why-ai-agents-fail";

export const posts: PostMeta[] = [fromChatbotToRobustAgent, whyAiAgentsFail].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export function getPostBySlug(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}
