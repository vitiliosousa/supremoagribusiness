import Image from "next/image";
import { ArrowRight, Leaf, Ship, Link2 } from "lucide-react";

const INDICATORS = [
  { icon: Leaf, label: "Produção Sustentável" },
  { icon: Ship, label: "Exportação Internacional" },
  { icon: Link2, label: "Cadeias Produtivas Integradas" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-950"
    >
      <Image
        src="/camposagricolasaonascerdosol.jpg"
        alt="Campos agrícolas ao nascer do sol"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/70 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 pb-20 pt-40 lg:px-10 lg:pb-28 lg:pt-56">
        <p className="thread-eyebrow text-gold-300">Moçambique · Agronegócio Global</p>

        <h1 className="mt-6 max-w-3xl text-balance font-serif text-[2.5rem] font-medium leading-[1.08] text-white sm:text-[3.25rem] lg:text-[4.25rem]">
          Agricultura Inteligente para Mercados Globais
        </h1>

        <p className="mt-6 max-w-xl text-balance text-[1.0625rem] leading-relaxed text-white/80 lg:text-[1.125rem]">
          Produzimos alimentos de elevada qualidade através de cadeias
          produtivas integradas, impulsionando a segurança alimentar e a
          exportação de produtos agrícolas moçambicanos.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#producao"
            className="group inline-flex items-center justify-center gap-2 rounded-[4px] bg-gold-500 px-7 py-3.5 text-[0.875rem] font-semibold tracking-wide text-forest-950 transition-colors hover:bg-gold-300"
          >
            Explorar Produção
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-[4px] border border-white/40 px-7 py-3.5 text-[0.875rem] font-semibold tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Falar com a Equipa
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-3">
          {INDICATORS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon size={18} className="shrink-0 text-gold-500" strokeWidth={1.5} />
              <dt className="text-[0.8125rem] font-medium tracking-wide text-white/80">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
