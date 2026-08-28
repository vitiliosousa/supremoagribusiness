"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Produção", href: "#producao" },
  { label: "Cadeias Produtivas", href: "#cadeias" },
  { label: "Exportação", href: "#exportacao" },
  { label: "Sustentabilidade", href: "#sustentabilidade" },
  { label: "Contacto", href: "#contacto" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[0.8125rem] font-medium tracking-wide transition-colors ${
                scrolled
                  ? "text-ink-600 hover:text-forest-800"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className={`hidden rounded-[4px] border px-5 py-2.5 text-[0.8125rem] font-semibold tracking-wide transition-colors lg:inline-block ${
            scrolled
              ? "border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white"
              : "border-white/60 text-white hover:bg-white hover:text-forest-800"
          }`}
        >
          Falar com a Equipa
        </a>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden ${scrolled || open ? "text-forest-800" : "text-white"}`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line-100 bg-surface-0 px-6 pb-6 pt-2 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-[0.9375rem] font-medium text-ink-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-[4px] bg-forest-800 px-5 py-3 text-center text-[0.875rem] font-semibold text-white"
          >
            Falar com a Equipa
          </a>
        </nav>
      )}
    </header>
  );
}
