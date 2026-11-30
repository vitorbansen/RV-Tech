import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; estreito?: boolean };

/** Largura máxima e respiro lateral padrão do site (16px no celular). */
export function Container({ children, className = "", estreito = false }: Props) {
  return (
    <div className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${estreito ? "max-w-3xl" : "max-w-6xl"} ${className}`}>
      {children}
    </div>
  );
}
