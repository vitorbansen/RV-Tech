import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variante = "primario" | "secundario" | "contorno-claro" | "texto";

const base =
  "inline-flex items-center justify-center gap-2 rounded-botao text-[0.95rem] font-medium transition-colors duration-200 disabled:opacity-60";

const variantes: Record<Variante, string> = {
  primario: "bg-destaque px-6 py-3 text-white hover:bg-destaque/85",
  secundario: "border border-neutral-300 px-6 py-3 text-texto hover:border-texto",
  "contorno-claro": "border border-neutral-600 px-6 py-3 text-white hover:border-white",
  texto: "text-destaque underline-offset-4 hover:underline",
};

type Comum = { variante?: Variante; className?: string; children: ReactNode };

type ComoLink = Comum & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">;
type ComoBotao = Comum & { href?: undefined } & Omit<ComponentProps<"button">, "className">;

export function Botao(props: ComoLink | ComoBotao) {
  const { variante = "primario", className = "", children, ...resto } = props;
  const classes = `${base} ${variantes[variante]} ${className}`;

  if (resto.href !== undefined) {
    return (
      <Link className={classes} {...(resto as ComoLink)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(resto as ComponentProps<"button">)}>
      {children}
    </button>
  );
}

/** Seta discreta usada em links de "saiba mais". */
export function Seta({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-3.5 ${className}`} fill="none">
      <path d="M3 8h9m-3.5-4L12 8l-3.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
