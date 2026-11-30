import { Revelar } from "./Revelar";

const etapas = [
  {
    titulo: "Conversa",
    texto: "Você conta como o seu negócio funciona hoje e o que gostaria de resolver. Sem compromisso.",
  },
  {
    titulo: "Proposta",
    texto: "Você recebe por escrito o que será feito, em quanto tempo e o investimento.",
  },
  {
    titulo: "Implantação",
    texto: "Montamos o sistema com os seus serviços, horários e informações, e mostramos para a equipe como usar.",
  },
  {
    titulo: "No ar",
    texto: "O sistema começa a funcionar no seu dia a dia, e você tem um canal direto com a gente para dúvidas e ajustes.",
  },
];

/** Linha do tempo da contratação. Sem numeração: a ordem vem da linha. */
export function Etapas() {
  return (
    <ol className="relative mt-14 grid gap-10 border-l border-neutral-300 pl-7 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-10">
      {etapas.map((e, i) => (
        <Revelar como="li" lado="baixo" key={e.titulo} className="relative">
          <span
            aria-hidden="true"
            className={`absolute -left-[calc(1.75rem+5px)] top-2 size-[9px] rounded-full lg:-top-[calc(2.5rem+5px)] lg:left-0 ${
              i === etapas.length - 1 ? "bg-destaque" : "border-2 border-texto bg-fundo"
            }`}
          />
          <h3 className="text-xl font-semibold tracking-[-0.015em]">{e.titulo}</h3>
          <p className="mt-2.5 leading-relaxed text-neutral-600">{e.texto}</p>
        </Revelar>
      ))}
    </ol>
  );
}
