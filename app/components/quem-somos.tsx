"use client";

import Image from "next/image";
import { Reveal } from "./reveal";
import { useLanguage } from "../i18n/language-context";

export function QuemSomos() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-0 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <Reveal className="lg:col-span-6">
          <p className="thread-eyebrow text-gold-600">{t.quemSomos.eyebrow}</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            {t.quemSomos.title}
          </h2>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-ink-600">
            {t.quemSomos.description1}
          </p>
          <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-ink-600">
            {t.quemSomos.description2}
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line-100 pt-8">
            {t.quemSomos.pillars.map((pillar) => (
              <li
                key={pillar}
                className="flex items-center gap-2.5 text-[0.8125rem] font-medium tracking-wide text-forest-800"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                {pillar}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-forest-950 sm:aspect-[5/4]">
            <Image
              src="/projectointegrado.jpg"
              alt={t.quemSomos.imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-forest-950/90 px-6 py-4 backdrop-blur-sm">
              <span className="text-[0.75rem] font-medium tracking-wide text-white/85">
                {t.quemSomos.imageCaption}
              </span>
              <span className="h-px w-10 shrink-0 bg-gold-500" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
