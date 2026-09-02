"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../i18n/language-context";
import { LanguageSwitcher } from "./language-switcher";

const NAV_HREFS = ["#inicio", "#producao", "#cadeias", "#exportacao", "#sustentabilidade", "#contacto"];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const light = !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-surface-0/90 backdrop-blur-md shadow-[0_1px_0_0_var(--line-100)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 lg:px-10">
        <a
          href="#inicio"
          className={`font-serif text-[1.15rem] font-semibold tracking-tight transition-colors ${
            scrolled || open ? "text-forest-800" : "text-white"
          }`}
        >
          Supremo <span className="text-gold-500">Agribusiness</span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_HREFS.map((href, i) => (
            <a
              key={href}
              href={href}
              className={`text-[0.8125rem] font-medium tracking-wide transition-colors ${
                scrolled
                  ? "text-ink-600 hover:text-forest-800"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {t.header.navLinks[i]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher light={light} />
          <a
            href="#contacto"
            className={`inline-block rounded-[4px] border px-5 py-2.5 text-[0.8125rem] font-semibold tracking-wide transition-colors ${
              scrolled
                ? "border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white"
                : "border-white/60 text-white hover:bg-white hover:text-forest-800"
            }`}
          >
            {t.header.talkToTeam}
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? t.header.closeMenu : t.header.openMenu}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden ${scrolled || open ? "text-forest-800" : "text-white"}`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line-100 bg-surface-0 px-6 pb-6 pt-2 lg:hidden">
          {NAV_HREFS.map((href, i) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-3 text-[0.9375rem] font-medium text-ink-900"
            >
              {t.header.navLinks[i]}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-[4px] bg-forest-800 px-5 py-3 text-center text-[0.875rem] font-semibold text-white"
          >
            {t.header.talkToTeam}
          </a>
          <div className="mt-4 flex justify-center border-t border-line-100 pt-4">
            <LanguageSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}
