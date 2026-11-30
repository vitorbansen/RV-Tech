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
  telefone: "(47) 3180-1803",
  /** Número do WhatsApp com código do país e DDD, só dígitos. */
  whatsapp: "554731801803",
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

/** Link do WhatsApp da empresa, com uma mensagem já escrita (opcional). */
export function linkWhatsApp(mensagem?: string) {
  const base = `https://wa.me/${empresa.whatsapp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

/** Mensagem pronta para o botão "Pedir proposta", com o segmento quando houver. */
export function mensagemProposta(segmento?: string) {
  return segmento
    ? `Olá! Vi o site da RV Tech e quero pedir uma proposta para ${segmento.toLowerCase()}.`
    : "Olá! Vi o site da RV Tech e quero pedir uma proposta.";
}

/** Link de telefone (só dígitos). */
export function linkTelefone() {
  return `tel:+55${empresa.telefone.replace(/\D/g, "")}`;
}
