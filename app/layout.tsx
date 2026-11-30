import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { empresa } from "@/data/empresa";
import "./globals.css";

const fonte = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--fonte-marca",
});

export const metadata: Metadata = {
  metadataBase: new URL(empresa.url),
  title: { default: `${empresa.nome} · ${empresa.frase}`, template: `%s · ${empresa.nome}` },
  description: `${empresa.frase} ${empresa.nome}, em ${empresa.cidade}.`,
  applicationName: empresa.nome,
};

export const viewport: Viewport = {
  themeColor: "#f2f3f5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={fonte.variable} suppressHydrationWarning>
      <head>
        {/* Marca que há JavaScript, para as animações de entrada não esconderem nada sem ele. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Cabecalho />
        {/* overflow-x-clip: o que entra pelos lados não cria rolagem horizontal (e não quebra o sticky). */}
        <main id="conteudo" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Rodape />
        <BotaoWhatsApp />
      </body>
    </html>
  );
}
