"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/lib/i18n";
import { getPostBySlug } from "@/data/posts";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Post not found</h1>
          <Link
            href="/blog"
            className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity"
          >
            {locale === "pt" ? "← Voltar ao blog" : "← Back to blog"}
          </Link>
        </div>
      </div>
    );
  }

  const Content = post.content[locale];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-foreground/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Logo size="md" />
          </Link>
          <div className="flex items-center gap-6">
            <LanguageSwitcher />
            <Link
              href="/blog"
              className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity"
            >
              Blog
            </Link>
          </div>
        </div>
      </header>

      <article className="py-28 md:py-40">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="space-y-4">
              <Link
                href="/blog"
                className="text-sm font-semibold uppercase tracking-widest text-foreground/40 hover:opacity-60 transition-opacity"
              >
                {locale === "pt" ? "← Voltar" : "← Back"}
              </Link>
              <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                {new Date(post.date + "T00:00:00").toLocaleDateString(
                  locale === "pt" ? "pt-BR" : "en-US",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </p>
              <h1 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
                {post.title[locale]}
              </h1>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="prose-custom space-y-6 text-lg text-foreground/60 leading-relaxed [&_h2]:text-foreground [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-4 [&_a]:text-foreground/80 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:opacity-60 [&_strong]:text-foreground/80 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-3 [&_li]:pl-1">
              <Content />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
