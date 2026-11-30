import Link from "next/link";
import type { Nicho } from "@/data/nichos";
import { Seta } from "./Botao";
import { PreviaNicho } from "./PreviaNicho";

/**
 * Card de um segmento na primeira tela: uma mini tela do sistema, o nome e o
 * resumo. O card inteiro leva para a página do segmento.
 */
export function CartaoNicho({ nicho }: { nicho: Nicho }) {
  return (
    <Link
      href={`/${nicho.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-neutral-200 bg-white transition-[border-color,box-shadow] duration-300 hover:border-neutral-300 hover:shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)]"
    >
      <PreviaNicho slug={nicho.slug} />

      <div className="flex flex-1 flex-col border-t border-neutral-200 p-4 sm:p-5">
        <h2 className="flex items-center justify-between gap-2 text-lg font-semibold tracking-[-0.015em] sm:text-xl">
          {nicho.nome}
          <Seta className="shrink-0 text-neutral-400 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-destaque" />
        </h2>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-neutral-600 max-sm:hidden">{nicho.resumo}</p>
      </div>
    </Link>
  );
}
