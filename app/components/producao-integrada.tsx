import { Sprout, Wheat, Factory, Warehouse, Truck, Ship } from "lucide-react";
import { Reveal } from "./reveal";

const STEPS = [
  { icon: Sprout, label: "Produção" },
  { icon: Wheat, label: "Colheita" },
  { icon: Factory, label: "Processamento" },
  { icon: Warehouse, label: "Armazenamento" },
  { icon: Truck, label: "Logística" },
  { icon: Ship, label: "Exportação" },
];

export function ProducaoIntegrada() {
  return (
    <section className="bg-forest-950 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <p className="thread-eyebrow text-gold-300">Produção Integrada</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-white lg:text-[2.5rem]">
            Um único fluxo, do campo ao porto.
          </h2>
        </Reveal>

        {/* Desktop: horizontal flow */}
        <Reveal delay={100} className="mt-20 hidden lg:block">
          <div className="relative grid grid-cols-6">
            <div className="absolute left-0 right-0 top-6 flex px-6">
              <div className="flow-line h-px w-full" />
            </div>
            {STEPS.map(({ icon: Icon, label }, i) => (
              <div key={label} className="relative flex flex-col items-center px-2 text-center">
                <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 bg-forest-950">
                  <Icon size={20} strokeWidth={1.5} className="text-gold-300" />
                </div>
                <span className="mt-5 font-mono text-[0.6875rem] tracking-wide text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 text-[0.9375rem] font-medium text-white">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Mobile: vertical flow */}
        <div className="mt-14 flex flex-col lg:hidden">
          {STEPS.map(({ icon: Icon, label }, i) => (
            <Reveal key={label} delay={i * 60} className="relative flex gap-5 pb-10 last:pb-0">
              {i < STEPS.length - 1 && (
                <div className="flow-line absolute left-6 top-12 h-[calc(100%-2.75rem)] w-px" />
              )}
              <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-forest-950">
                <Icon size={20} strokeWidth={1.5} className="text-gold-300" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-mono text-[0.6875rem] tracking-wide text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1rem] font-medium text-white">{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
