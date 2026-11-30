/*
  Dados da empresa. Troque os valores entre colchetes pelos dados reais.
  Tudo o que aparece no site (cabeçalho, rodapé, contato, privacidade, SEO)
  lê daqui.
*/
export const empresa = {
  nome: "RV Tech",
  frase: "Sistemas e sites sob medida para negócios locais.",
  cidade: "Joinville, SC",

  socios: [
    { nome: "[Nome 1]", foto: "/socios/socio-1.png" },
    { nome: "[Nome 2]", foto: "/socios/socio-2.png" },
  ],

  email: "[e-mail corporativo]",
  telefone: "[número corporativo]",
  instagram: "[@instagram]",
  cnpj: "[CNPJ]",

  // Endereço público do site, usado no sitemap, no robots e no Open Graph.
  // Troque pelo domínio real (ex.: https://www.seudominio.com.br).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** Link do Instagram a partir do @. */
export function linkInstagram() {
  const usuario = empresa.instagram.replace(/^\[?@?/, "").replace(/\]$/, "");
  return `https://instagram.com/${usuario}`;
}

/** Link de telefone (só dígitos). */
export function linkTelefone() {
  return `tel:+55${empresa.telefone.replace(/\D/g, "")}`;
}
