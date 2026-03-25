"use client";

import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/lib/i18n";
import { posts } from "@/data/posts";
import Link from "next/link";

export default function BlogPage() {
  const { locale, t } = useLocale();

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
              href="/"
              className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity"
            >
              {t.headerContact}
            </Link>
          </div>
        </div>
      </header>

      <section className="py-28 md:py-40">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Blog.
            </h1>
            <div className="space-y-16">
              {posts.map((post) => (
                <article key={post.slug} className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    {new Date(post.date + "T00:00:00").toLocaleDateString(
                      locale === "pt" ? "pt-BR" : "en-US",
                      { year: "numeric", month: "long", day: "numeric" }
                    )}
                  </p>
                  <h2 className="text-xl font-bold">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:opacity-60 transition-opacity"
                    >
                      {post.title[locale]}
                    </Link>
                  </h2>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    {post.summary[locale]}
                  </p>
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
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
