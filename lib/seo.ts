import type { Metadata } from "next";
import { empresa } from "@/data/empresa";

type Entrada = { titulo: string; descricao: string; caminho: string };

/** Título, descrição e Open Graph (com a logo) para cada página. */
export function criarMetadata({ titulo, descricao, caminho }: Entrada): Metadata {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: empresa.nome,
      title: titulo,
      description: descricao,
      url: caminho,
      images: [{ url: "/marca/og.png", width: 1200, height: 630, alt: `Logo ${empresa.nome}` }],
    },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images: ["/marca/og.png"] },
  };
}
