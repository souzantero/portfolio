"use client";

import { useLocale } from "@/lib/i18n";

export function PDFDownloadButton() {
  const { t } = useLocale();

  return (
    <button
      onClick={() => window.print()}
      className="text-sm font-semibold uppercase tracking-widest hover:opacity-60 transition-opacity cursor-pointer print:hidden"
      aria-label={t.pdfAriaLabel}
    >
      {t.pdfDownload}
    </button>
  );
}
