"use client";

import { ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n/language-context";
import type { Locale } from "../i18n/translations";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "pt", label: "Português" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export function LanguageSwitcher({ light = false }: { light?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="relative flex items-center">
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        aria-label="Language"
        className={`appearance-none rounded-[4px] border bg-transparent py-1.5 pl-3 pr-7 text-[0.8125rem] font-medium tracking-wide transition-colors focus:outline-none ${
          light
            ? "border-white/30 text-white/85 hover:border-white/60"
            : "border-line-100 text-ink-600 hover:border-forest-800"
        }`}
      >
        {LOCALES.map(({ code, label }) => (
          <option key={code} value={code} className="text-ink-900">
            {label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className={`pointer-events-none absolute right-2.5 ${light ? "text-white/70" : "text-ink-400"}`}
      />
    </div>
  );
}
