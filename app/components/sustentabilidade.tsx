"use client";

import { Leaf, Droplets, Users, Cpu } from "lucide-react";
import { Reveal } from "./reveal";
import { useLanguage } from "../i18n/language-context";

const PILLAR_ICONS = [Leaf, Droplets, Users, Cpu];

export function Sustentabilidade() {
  const { t } = useLanguage();

  return (
    <section id="sustentabilidade" className="bg-surface-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="thread-eyebrow text-gold-600">{t.sustentabilidade.eyebrow}</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            {t.sustentabilidade.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line-100 bg-line-100 sm:grid-cols-2 lg:grid-cols-4">
          {PILLAR_ICONS.map((Icon, i) => {
            const { title, description } = t.sustentabilidade.pillars[i];
            return (
              <Reveal key={title} delay={i * 90} className="h-full">
                <div className="flex h-full flex-col bg-surface-0 p-8">
                  <Icon size={24} strokeWidth={1.5} className="text-forest-700" />
                  <h3 className="mt-5 text-[1.0625rem] font-semibold text-forest-950">
                    {title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
                    {description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
