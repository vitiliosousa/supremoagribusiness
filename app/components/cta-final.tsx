"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../i18n/language-context";

export function CtaFinal() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden py-32 lg:py-44" id="contacto-cta">
      <Image
        src="/camposagricolasaonascerdosol.jpg"
        alt={t.ctaFinal.imageAlt}
        fill
        quality={90}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-forest-950/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-forest-950/60" />

      <div className="relative mx-auto max-w-[1280px] px-6 text-center lg:px-10">
        <p className="thread-eyebrow justify-center text-gold-300">
          {t.ctaFinal.eyebrow}
        </p>
        <h2 className="mx-auto mt-6 max-w-2xl text-balance font-serif text-[2rem] font-medium leading-tight text-white lg:text-[2.75rem]">
          {t.ctaFinal.title}
        </h2>
        <a
          href="#contacto"
          className="group mt-10 inline-flex items-center gap-2 rounded-[4px] bg-gold-500 px-8 py-4 text-[0.875rem] font-semibold tracking-wide text-forest-950 transition-colors hover:bg-gold-300"
        >
          {t.ctaFinal.cta}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
