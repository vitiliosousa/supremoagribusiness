"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../i18n/language-context";

function Facebook(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V12H8v3h2.5v6H14v-6h2.3l.7-3h-3V9.6c0-.35.15-.6.5-.6Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Instagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.6" cy="7.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Linkedin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <line x1="8" y1="10.5" x2="8" y2="16" strokeLinecap="round" />
      <circle cx="8" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 16v-3.2c0-1.3.9-2.3 2.2-2.3s2.1 1 2.1 2.3V16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const COLUMN_HREFS = [
  ["#producao", "#producao", "#producao", "#cadeias"],
  ["#exportacao", "#exportacao", "#exportacao"],
  ["#sustentabilidade", "#sustentabilidade", "#sustentabilidade"],
];

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer id="contacto" className="bg-forest-950 pt-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-[1.25rem] font-semibold text-white">
              Supremo <span className="text-gold-500">Agribusiness</span>
            </p>
            <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-white/60">
              {t.footer.tagline}
            </p>

            <div className="mt-8 flex flex-col gap-3 text-[0.875rem] text-white/70">
              <span className="flex items-center gap-3">
                <Mail size={16} strokeWidth={1.5} />
                {t.footer.contactEmail}
              </span>
              <span className="flex items-center gap-3">
                <Phone size={16} strokeWidth={1.5} />
                {t.footer.contactPhone}
              </span>
              <span className="flex items-center gap-3">
                <MapPin size={16} strokeWidth={1.5} />
                {t.footer.contactAddress}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {t.footer.columns.map((col, colIndex) => (
              <div key={col.title}>
                <h4 className="text-[0.75rem] font-semibold uppercase tracking-widest text-gold-500">
                  {col.title}
                </h4>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((label, linkIndex) => (
                    <li key={label}>
                      <a
                        href={COLUMN_HREFS[colIndex][linkIndex]}
                        className="text-[0.875rem] text-white/65 hover:text-white"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">
          <p className="text-[0.8125rem] text-white/45">
            © {new Date().getFullYear()} Supremo Agribusiness. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="Facebook" className="text-white/50 hover:text-gold-300">
              <Facebook width={18} height={18} />
            </a>
            <a href="#" aria-label="Instagram" className="text-white/50 hover:text-gold-300">
              <Instagram width={18} height={18} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white/50 hover:text-gold-300">
              <Linkedin width={18} height={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
