import { ShieldCheck, BadgeCheck, Route, Boxes } from "lucide-react";
import { Reveal } from "./reveal";
import { ExportRouteMap } from "./export-route-map";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Controlo de Qualidade",
    description:
      "Inspeção e monitorização em cada etapa, do campo à embalagem final.",
  },
  {
    icon: BadgeCheck,
    title: "Certificações",
    description:
      "Conformidade com normas internacionais de segurança alimentar e origem.",
  },
  {
    icon: Route,
    title: "Logística Internacional",
    description:
      "Rotas otimizadas por via marítima, terrestre e aérea até aos principais portos globais.",
  },
  {
    icon: Boxes,
    title: "Cadeia de Abastecimento",
    description:
      "Rastreabilidade completa, do lote de origem ao contentor de exportação.",
  },
];

export function Exportacao() {
  return (
    <section id="exportacao" className="bg-forest-950 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <Reveal className="lg:col-span-5">
          <p className="thread-eyebrow text-gold-300">Exportação Internacional</p>
          <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-white lg:text-[2.5rem]">
            Da produção moçambicana para os mercados do mundo.
          </h2>

          <dl className="mt-12 flex flex-col gap-8">
            {POINTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <Icon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-500" />
                <div>
                  <dt className="text-[1rem] font-semibold text-white">{title}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/65">
                    {description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="flex items-center lg:col-span-7">
          <ExportRouteMap />
        </Reveal>
      </div>
    </section>
  );
}
