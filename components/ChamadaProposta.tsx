import { linkWhatsApp, mensagemProposta } from "@/data/empresa";
import { Botao } from "./Botao";
import { Secao } from "./Secao";

type Props = { titulo: string; texto?: string; segmento?: string };

/** Bloco final de página com o convite para pedir proposta. */
export function ChamadaProposta({
  titulo,
  texto = "Conte como o seu negócio funciona hoje. A gente responde com uma proposta sob medida.",
  segmento,
}: Props) {
  return (
    <Secao tom="escuro">
      <div className="max-w-2xl">
        <h2 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance sm:text-5xl">{titulo}</h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-300">{texto}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Botao href={linkWhatsApp(mensagemProposta(segmento))} target="_blank" rel="noopener noreferrer">
            Pedir proposta
          </Botao>
          <Botao href="/#contato" variante="contorno-claro">
            Fale com a gente
          </Botao>
        </div>
      </div>
    </Secao>
  );
}
