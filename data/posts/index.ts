export type { PostMeta } from "./types";

import type { PostMeta } from "./types";
import { fromChatbotToRobustAgent } from "./from-chatbot-to-robust-agent";
import { whyAiAgentsFail } from "./why-ai-agents-fail";
import { howASoftwareEngineerFoundHisPathInTheAgeOfAi } from "./how-a-software-engineer-found-his-path-in-the-age-of-ai";

export const posts: PostMeta[] = [fromChatbotToRobustAgent, whyAiAgentsFail, howASoftwareEngineerFoundHisPathInTheAgeOfAi].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export function getPostBySlug(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}
