import type { ReactNode } from "react";

type Lado = "auto" | "esquerda" | "direita" | "baixo";

type Props = {
  children: ReactNode;
  className?: string;
  /** "auto" decide pela posição na tela: metade esquerda entra pela esquerda, direita pela direita, largura total sobe. */
  lado?: Lado;
  como?: "div" | "section" | "li";
};

const classes: Record<Lado, string> = {
  auto: "animatedSide",
  esquerda: "animatedElementLeft",
  direita: "animatedElementRight",
  baixo: "animatedElementBottom",
};

/** Marca um bloco para a animação de entrada. Quem anima é o <AnimacoesDeEntrada /> do template. */
export function Revelar({ children, className = "", lado = "auto", como: Tag = "div" }: Props) {
  return <Tag className={`${classes[lado]} ${className}`}>{children}</Tag>;
}
