"use client";

import Image from "next/image";
import { Sprout, Citrus, Workflow } from "lucide-react";
import { Reveal } from "./reveal";
import { useLanguage } from "../i18n/language-context";

const AREA_META = [
  { icon: Sprout, image: "/horticultura.jpg" },
  { icon: Citrus, image: "/fruticultura.jpg" },
  { icon: Workflow, image: "/projectointegrado.jpg" },
];

export function AreasProducao() {
  const { t } = useLanguage();

  return (
    <section id="producao" className="bg-surface-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <p className="thread-eyebrow text-gold-600">{t.areasProducao.eyebrow}</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            {t.areasProducao.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {AREA_META.map(({ icon: Icon, image }, i) => {
            const { title, description } = t.areasProducao.areas[i];
            return (
              <Reveal key={title} delay={i * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-line-100 bg-surface-0 transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(14,34,22,0.25)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(min-width: 768px) 33vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <Icon size={22} strokeWidth={1.5} className="text-forest-700" />
                    <h3 className="mt-4 font-serif text-[1.25rem] font-medium text-forest-950">
                      {title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
                      {description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
