"use client";

import { useLocale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <button
      onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
      className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity cursor-pointer"
      aria-label={locale === "pt" ? "Switch to English" : "Mudar para Português"}
    >
      {locale === "pt" ? "EN" : "PT"}
    </button>
  );
}
