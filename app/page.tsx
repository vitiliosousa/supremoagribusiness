import { SiteHeader } from "./components/site-header";
import { Hero } from "./components/hero";
import { QuemSomos } from "./components/quem-somos";
import { AreasProducao } from "./components/areas-producao";
import { CadeiasProdutivas } from "./components/cadeias-produtivas";
import { ProducaoIntegrada } from "./components/producao-integrada";
import { Exportacao } from "./components/exportacao";
import { Sustentabilidade } from "./components/sustentabilidade";
import { Sinergias } from "./components/sinergias";
import { CtaFinal } from "./components/cta-final";
import { SiteFooter } from "./components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <QuemSomos />
        <AreasProducao />
        <CadeiasProdutivas />
        <ProducaoIntegrada />
        <Exportacao />
        <Sustentabilidade />
        <Sinergias />
        <CtaFinal />
      </main>
      <SiteFooter />
    </>
  );
}
