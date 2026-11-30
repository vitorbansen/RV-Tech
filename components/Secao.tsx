import type { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** "fundo" (cinza da marca), "branco" ou "escuro". */
  tom?: "fundo" | "branco" | "escuro";
};

const tons = {
  fundo: "bg-fundo text-texto",
  branco: "bg-white text-texto",
  escuro: "bg-principal text-white",
};

export function Secao({ id, children, className = "", tom = "fundo" }: Props) {
  return (
    <section id={id} className={`py-20 sm:py-28 lg:py-32 ${tons[tom]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

type TituloProps = { titulo: string; texto?: string; className?: string; escuro?: boolean; nivel?: "h1" | "h2" };

/** Título de seção em caixa normal, com texto de apoio opcional. */
export function TituloSecao({ titulo, texto, className = "", escuro = false, nivel: H = "h2" }: TituloProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <H className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance sm:text-5xl">{titulo}</H>
      {texto && (
        <p className={`mt-5 text-lg leading-relaxed text-pretty sm:text-xl ${escuro ? "text-neutral-300" : "text-neutral-600"}`}>
          {texto}
        </p>
      )}
    </div>
  );
}
