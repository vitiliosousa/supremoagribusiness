import Image from "next/image";
import { Reveal } from "./reveal";

const CULTURES = [
  {
    name: "Arroz",
    image: "/arroz.jpg",
    description:
      "Produção em várzeas irrigadas, com variedades de alto rendimento adaptadas ao clima moçambicano.",
  },
  {
    name: "Milho",
    image: "/milho.jpg",
    description:
      "Cultura base da segurança alimentar nacional, com potencial de excedente para exportação.",
  },
  {
    name: "Feijão",
    image: "/feijao.jpg",
    description:
      "Leguminosa de rotação que fortalece o solo e diversifica a cadeia produtiva.",
  },
  {
    name: "Soja",
    image: "/soja.jpg",
    description:
      "Oleaginosa de elevado valor comercial, processada localmente antes de seguir para exportação.",
  },
  {
    name: "Gergelim",
    image: "/gergelim.jpg",
    description:
      "Cultura de exportação com procura crescente em mercados internacionais.",
  },
];

export function CadeiasProdutivas() {
  return (
    <section id="cadeias" className="bg-surface-0 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="thread-eyebrow text-gold-600">Cadeias Produtivas</p>
            <h2 className="mt-5 text-balance font-serif text-[2rem] font-medium leading-tight text-forest-950 lg:text-[2.5rem]">
              Cinco culturas, uma rede de valor integrada.
            </h2>
          </div>
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-600">
            Cada cadeia é gerida de forma independente e rastreável, da
            semente à exportação, assegurando qualidade constante em cada
            lote.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CULTURES.map((culture, i) => (
            <Reveal key={culture.name} delay={i * 80}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[4px] bg-forest-950">
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Image
                    src={culture.image}
                    alt={culture.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
                    className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/10 to-transparent" />
                  <h3 className="absolute bottom-4 left-6 font-serif text-[1.375rem] font-medium text-white">
                    {culture.name}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.875rem] leading-relaxed text-white/75">
                    {culture.description}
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
