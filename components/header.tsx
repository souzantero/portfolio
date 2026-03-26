"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { PDFDownloadButton } from "./pdf-download-button";
import { useLocale } from "@/lib/i18n";

interface NavItem {
  label: string;
  href: string;
  isAnchor?: boolean;
}

interface HeaderProps {
  showPdf?: boolean;
  navItems?: NavItem[];
  logoLink?: string;
}

export function Header({ showPdf = false, navItems = [], logoLink }: HeaderProps) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const logo = logoLink ? (
    <Link href={logoLink}>
      <Logo size="md" />
    </Link>
  ) : (
    <Logo size="md" />
  );

  const linkClass =
    "text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity";

  const drawerLinkClass =
    "text-lg font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity";

  return (
    <>
      <header className="border-b border-foreground/10 print:hidden">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {logo}

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <LanguageSwitcher />
            {showPdf && <PDFDownloadButton />}
            {navItems.map((item) =>
              item.isAnchor ? (
                <a key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                open ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                open ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={`fixed inset-0 z-40 bg-background/80 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-64 bg-background border-l border-foreground/10 transform transition-transform duration-300 ease-in-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={() => setOpen(false)}
            className="w-10 h-10 flex items-center justify-center"
            aria-label="Close menu"
          >
            <span className="block w-6 h-0.5 bg-foreground rotate-45 absolute" />
            <span className="block w-6 h-0.5 bg-foreground -rotate-45 absolute" />
          </button>
        </div>

        <nav className="flex flex-col gap-6 px-6 pt-4">
          <LanguageSwitcher />
          {showPdf && <PDFDownloadButton />}
          {navItems.map((item) =>
            item.isAnchor ? (
              <a
                key={item.href}
                href={item.href}
                className={drawerLinkClass}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={drawerLinkClass}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </>
  );
}
