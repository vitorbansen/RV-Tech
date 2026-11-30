import Image from "next/image";
import Link from "next/link";
import type { Nicho } from "@/data/nichos";
import { Seta } from "./Botao";

/**
 * Linha de um nicho na lista da página inicial: nome, resumo e uma miniatura
 * da tela do celular. A linha inteira leva para a página do nicho.
 */
export function BlocoNicho({ nicho }: { nicho: Nicho }) {
  return (
    <Link
      href={`/${nicho.slug}`}
      className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-7 sm:grid-cols-[minmax(0,13rem)_1fr_auto] sm:gap-10 sm:py-9"
    >
      <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">{nicho.nome}</h3>
      <div className="col-span-1 row-start-2 sm:row-start-auto">
        <p className="max-w-md leading-relaxed text-neutral-600">{nicho.resumo}</p>
        <span className="mt-3 flex items-center gap-1.5 text-sm font-medium text-destaque">
          Conhecer
          <Seta className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
      <div className="relative col-start-2 row-span-2 row-start-1 aspect-[390/844] w-16 overflow-hidden rounded-[22%/10%] border-[3px] border-principal bg-neutral-200 sm:col-start-auto sm:row-span-1 sm:row-start-auto sm:w-20">
        <Image
          src={nicho.telas.celular.src}
          alt=""
          fill
          sizes="80px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </Link>
  );
}
