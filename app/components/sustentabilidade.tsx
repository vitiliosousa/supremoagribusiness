import { Leaf, Droplets, Users, Cpu } from "lucide-react";
import { Reveal } from "./reveal";

const PILLARS = [
  {
    icon: Leaf,
    title: "Agricultura Sustentável",
    description:
      "Práticas de cultivo que preservam a fertilidade do solo e a biodiversidade a longo prazo.",
  },
  {
    icon: Droplets,
    title: "Gestão Eficiente da Água",
    description:
      "Sistemas de irrigação de precisão que reduzem o consumo hídrico sem comprometer a produtividade.",
  },
  {
    icon: Users,
    title: "Desenvolvimento das Comunidades",
    description:
      "Criação de emprego local e capacitação técnica das comunidades onde operamos.",
  },
  {
    icon: Cpu,
    title: "Inovação Tecnológica",
    description:
      "Monitorização de dados agrícolas para decisões mais precisas e produção mais eficiente.",
  },
];

export function Sustentabilidade() {
  return (
    <section id="sustentabilidade" className="bg-surface-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="thread-eyebrow text-gold-600">Sustentabilidade</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            Produzir Hoje Preservando o Amanhã
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line-100 bg-line-100 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, description }, i) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
