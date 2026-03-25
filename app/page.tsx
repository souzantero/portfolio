"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { PDFDownloadButton } from "@/components/pdf-download-button";
import { useLocale } from "@/lib/i18n";

export default function CVPage() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-foreground/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-6">
            <LanguageSwitcher />
            <PDFDownloadButton />
            <Link
              href="/blog"
              className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity"
            >
              Blog
            </Link>
            <a
              href="#contato"
              className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity"
            >
              {t.headerContact}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-28 md:py-40">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <img
              src="/avatar.jpeg"
              alt="Felipe Antero"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto object-cover border-2 border-foreground/10"
            />
            <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-tight">
              {t.heroTitle1}
              <br />
              <span className="text-foreground/60">
                {t.heroTitle2}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
              {t.heroSubtitle}
            </p>
            <p className="text-sm uppercase tracking-widest text-foreground/30">
              {t.heroLocation}
            </p>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              {t.aboutHeading}
            </h2>
            <div className="space-y-6 text-lg text-foreground/60 leading-relaxed">
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <p className="print:break-before-page">{t.aboutP3}</p>
              <p>
                <span className="text-foreground/80 font-medium">
                  {t.aboutSkill1Label}
                </span>{" "}
                {t.aboutSkill1}
              </p>
              <p>
                <span className="text-foreground/80 font-medium">
                  {t.aboutSkill2Label}
                </span>{" "}
                {t.aboutSkill2}
              </p>
              <p>
                <span className="text-foreground/80 font-medium">
                  {t.aboutSkill3Label}
                </span>{" "}
                {t.aboutSkill3}
              </p>
              <p>{t.aboutP4}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section className="py-28 md:py-40 border-t border-foreground/10 print:break-before-page">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              {t.projectsHeading}
            </h2>
            <div className="space-y-16">
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    {t.dealDeskDate}
                  </p>
                  <h3 className="text-xl font-bold">
                    <a
                      href="https://app.dealdesk.com.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      Deal Desk ↗
                    </a>
                  </h3>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    {t.dealDeskDesc}
                  </p>
                </div>
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed">
                  <p>{t.dealDeskP1}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "FastAPI",
                    "LangChain",
                    "LangGraph",
                    "LLM",
                    "PostgreSQL",
                    "Redis",
                    "WhatsApp API",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    {t.pinePlatformDate}
                  </p>
                  <h3 className="text-xl font-bold">
                    <a
                      href="https://pine.net.br/platform"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      PINE Platform ↗
                    </a>
                  </h3>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    {t.pinePlatformDesc}
                  </p>
                </div>
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed">
                  <p>{t.pinePlatformP1}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "React",
                    "TypeScript",
                    "Next.js",
                    "FastAPI",
                    "PostgreSQL",
                    "LangChain",
                    "LangGraph",
                    "RAG",
                    "Multi-tenant",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                    {t.slimPassDate}
                  </p>
                  <h3 className="text-xl font-bold">
                    <a
                      href="https://slimpass.com.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      SlimPass ↗
                    </a>
                  </h3>
                  <p className="text-lg text-foreground/60 leading-relaxed">
                    {t.slimPassDesc}
                  </p>
                </div>
                <div className="space-y-4 text-lg text-foreground/60 leading-relaxed">
                  <p>{t.slimPassP1}</p>
                  <p>{t.slimPassP2}</p>
                  <p>{t.slimPassP3}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "Node.js",
                    "Python",
                    "LangChain",
                    "LangGraph",
                    "LangSmith",
                    "AI Agents",
                    "LLM",
                    "DevOps",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-semibold uppercase tracking-widest text-foreground/40 border border-foreground/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiência */}
      <section className="py-28 md:py-40 border-t border-foreground/10 print:break-before-page">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              {t.experienceHeading}
            </h2>
            <div className="space-y-16">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.exp1Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.exp1Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.exp1Desc}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.exp2Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.exp2Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.exp2Desc}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.exp3Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.exp3Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.exp3Desc}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.exp4Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.exp4Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.exp4Desc}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.exp5Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.exp5Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.exp5Desc}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.exp6Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.exp6Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.exp6Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formação */}
      <section className="py-28 md:py-40 border-t border-foreground/10 print:break-before-page">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              {t.educationHeading}
            </h2>
            <div className="space-y-16">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.edu1Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.edu1Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.edu1Institution}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.edu2Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.edu2Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.edu2Institution}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.edu3Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.edu3Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.edu3Institution}
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.edu4Date}
                </p>
                <h3 className="text-xl font-bold">
                  {t.edu4Title}
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  {t.edu4Institution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section className="py-28 md:py-40 border-t border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-16">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              {t.skillsHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.skillCat1}
                </p>
                <ul className="space-y-3 text-lg text-foreground/60 leading-relaxed">
                  <li>LangChain / LangGraph</li>
                  <li>RAG</li>
                  <li>AI Agents</li>
                  <li>{t.skillContextEngineering}</li>
                  <li>Evals</li>
                  <li>Tools / MCPs / Skills</li>
                  <li>LLMs (OpenAI, Anthropic, Google)</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.skillCat2}
                </p>
                <ul className="space-y-3 text-lg text-foreground/60 leading-relaxed">
                  <li>Python / FastAPI</li>
                  <li>Node.js / TypeScript</li>
                  <li>PostgreSQL / MongoDB / Redis</li>
                  <li>{t.skillMessaging}</li>
                  <li>Docker / Kubernetes</li>
                  <li>CI/CD / DevOps</li>
                  <li>{t.skillObservability}</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-widest text-foreground/30">
                  {t.skillCat3}
                </p>
                <ul className="space-y-3 text-lg text-foreground/60 leading-relaxed">
                  <li>React / Next.js</li>
                  <li>{t.skillSoftwareArch}</li>
                  <li>{t.skillAPIDesign}</li>
                  <li>{t.skillDistributed}</li>
                  <li>TDD</li>
                  <li>Cloud Computing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-28 md:py-40 border-t border-foreground/10 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              {t.contactHeading}
            </h2>
            <p className="text-lg text-foreground/60 leading-relaxed">
              {t.contactSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:felipe@pine.net.br"
                className="inline-block bg-primary text-white text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-80 transition-opacity"
              >
                {t.contactEmail}
              </a>
              <a
                href="https://wa.me/5541989015115"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-foreground/20 text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-60 transition-opacity"
              >
                WhatsApp
              </a>
              <a
                href="https://linkedin.com/in/souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-foreground/20 text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-60 transition-opacity"
              >
                LinkedIn
              </a>
              <a
                href="https://medium.com/@souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-foreground/20 text-sm font-semibold uppercase tracking-widest px-8 py-4 hover:opacity-60 transition-opacity"
              >
                Blog
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-foreground/10 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4 text-sm text-foreground/40">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href="mailto:felipe@pine.net.br"
                className="hover:text-foreground transition-colors"
              >
                felipe@pine.net.br
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://github.com/souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                GitHub
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://linkedin.com/in/souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://wa.me/5541989015115"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                WhatsApp
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://medium.com/@souzantero"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Blog
              </a>
              <span className="hidden sm:inline">|</span>
              <span>{t.footerName}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
