import type { Metadata } from "next";
import { Spectral, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./i18n/language-context";

const spectral = Spectral({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Supremo Agribusiness — Cultivando Valor. Exportando o Futuro.",
  description:
    "Produção agrícola em larga escala, cadeias produtivas integradas e exportação de Moçambique para mercados globais. Agricultura sustentável e tecnologicamente avançada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-MZ"
      className={`${spectral.variable} ${manrope.variable} ${plexMono.variable}`} suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
