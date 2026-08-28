import Image from "next/image";
import { Sprout, Citrus, Workflow } from "lucide-react";
import { Reveal } from "./reveal";

const AREAS = [
  {
    icon: Sprout,
    title: "Horticultura",
    description:
      "Cultivo intensivo de hortícolas sob controlo climático e irrigação de precisão, garantindo qualidade e regularidade de fornecimento.",
    image: "/horticultura.jpg",
  },
  {
    icon: Citrus,
    title: "Fruticultura",
    description:
      "Pomares de elevada produtividade, geridos com práticas agronómicas avançadas orientadas para os padrões de exportação.",
    image: "/fruticultura.jpg",
  },
  {
    icon: Workflow,
    title: "Projeto Integrado de Produção Agrícola",
    description:
      "Um modelo que une produção, processamento e armazenamento numa só cadeia de valor, da semente ao mercado internacional.",
    image: "/projectointegrado.jpg",
  },
];

export function AreasProducao() {
  return (
    <section id="producao" className="bg-surface-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <p className="thread-eyebrow text-gold-600">Áreas de Produção</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
            Três frentes de produção, um único padrão de excelência.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {AREAS.map(({ icon: Icon, title, description, image }, i) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
