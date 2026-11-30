import { linkWhatsApp } from "@/data/empresa";

export type DadosContato = {
  nome: string;
  empresa: string;
  segmento: string;
  telefone: string;
  mensagem: string;
};

/**
 * Envio do formulário de contato: monta o link do WhatsApp da empresa com a
 * mensagem já escrita a partir dos campos. A pessoa só confirma no WhatsApp.
 */
export function linkContatoWhatsApp(d: DadosContato) {
  const linhas = [
    "Olá! Vim pelo site da RV Tech e quero pedir uma proposta.",
    "",
    `Nome: ${d.nome.trim()}`,
    ...(d.empresa.trim() ? [`Empresa: ${d.empresa.trim()}`] : []),
    `Segmento: ${d.segmento}`,
    `Telefone: ${d.telefone}`,
    "",
    d.mensagem.trim(),
  ];
  return linkWhatsApp(linhas.join("\n"));
}
