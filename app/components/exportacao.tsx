"use client";

import { ShieldCheck, BadgeCheck, Route, Boxes } from "lucide-react";
import { Reveal } from "./reveal";
import { ExportRouteMap } from "./export-route-map";
import { useLanguage } from "../i18n/language-context";

const POINT_ICONS = [ShieldCheck, BadgeCheck, Route, Boxes];

export function Exportacao() {
  const { t } = useLanguage();

  return (
    <section id="exportacao" className="bg-forest-950 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <Reveal className="lg:col-span-5">
          <p className="thread-eyebrow text-gold-300">{t.exportacao.eyebrow}</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-white lg:text-[2.5rem]">
            {t.exportacao.title}
          </h2>

          <dl className="mt-12 flex flex-col gap-8">
            {POINT_ICONS.map((Icon, i) => {
              const { title, description } = t.exportacao.points[i];
              return (
                <div key={title} className="flex gap-4">
                  <Icon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-500" />
                  <div>
                    <dt className="text-[1rem] font-semibold text-white">{title}</dt>
                    <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/65">
                      {description}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </Reveal>

        <Reveal delay={120} className="flex items-center lg:col-span-7">
          <ExportRouteMap />
        </Reveal>
      </div>
    </section>
  );
}
