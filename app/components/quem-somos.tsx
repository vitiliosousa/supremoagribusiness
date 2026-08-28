import Image from "next/image";
import { Reveal } from "./reveal";

const PILLARS = [
  "Produção Agrícola",
  "Cadeias Produtivas",
  "Exportação",
];

export function QuemSomos() {
  return (
    <section className="bg-surface-0 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <Reveal className="lg:col-span-6">
          <p className="thread-eyebrow text-gold-600">Quem Somos</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            Transformamos o agronegócio moçambicano através de inovação,
            eficiência e investimento.
          </h2>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-ink-600">
            A Supremo Agribusiness integra produção, processamento e
            logística num único sistema, elevando o padrão da agricultura
            nacional aos requisitos dos mercados mais exigentes do mundo.
            Investimos em tecnologia, gestão hídrica e capital humano para
            que cada hectare cultivado gere valor consistente — da terra ao
            porto.
          </p>
          <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-ink-600">
            A nossa visão é posicionar Moçambique como fornecedor de
            referência em produtos agrícolas de exportação, através de
            cadeias produtivas transparentes e rastreáveis.
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line-100 pt-8">
            {PILLARS.map((pillar) => (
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
              alt="Equipa Supremo Agribusiness numa unidade de produção integrada"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-forest-950/90 px-6 py-4 backdrop-blur-sm">
              <span className="text-[0.75rem] font-medium tracking-wide text-white/85">
                Projeto Integrado de Produção Agrícola
              </span>
              <span className="h-px w-10 shrink-0 bg-gold-500" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
