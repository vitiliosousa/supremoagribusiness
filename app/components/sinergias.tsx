import { Compass, Landmark, ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";

const SYNERGIES = [
  {
    icon: Compass,
    title: "Turismo",
    description:
      "Integração entre produção agrícola, turismo rural e valorização do território, criando experiências autênticas ligadas à terra que produz.",
  },
  {
    icon: Landmark,
    title: "Capital Advisory",
    description:
      "Estruturação de investimentos, desenvolvimento de projetos agrícolas e parcerias estratégicas para acelerar o crescimento do setor.",
  },
];

export function Sinergias() {
  return (
    <section className="bg-surface-0 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <p className="thread-eyebrow text-gold-600">Sinergias Estratégicas</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            Valor que se estende além do campo.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SYNERGIES.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 100}>
              <article className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[4px] bg-forest-950 p-10">
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, var(--gold-300) 0px, var(--gold-300) 1px, transparent 1px, transparent 22px)",
                  }}
                />
                <div className="relative flex items-center justify-between">
                  <Icon size={28} strokeWidth={1.5} className="text-gold-300" />
                  <ArrowUpRight
                    size={20}
                    className="text-white/40 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold-300"
                  />
                </div>
                <div className="relative">
                  <h3 className="font-serif text-[1.5rem] font-medium text-white">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-white/70">
                    {description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
