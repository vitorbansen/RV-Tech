import Image from "next/image";
import Link from "next/link";
import type { Nicho, Tela } from "@/data/nichos";
import { Seta } from "./Botao";

/** Tela do aparelho: a imagem quando já existe, senão fica em branco. */
function TelaAparelho({ tela, mostrar, sizes, className }: { tela: Tela; mostrar: boolean; sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      {mostrar && <Image src={tela.src} alt="" fill sizes={sizes} className="object-cover object-top" />}
    </div>
  );
}

/**
 * Card de um segmento na primeira tela: notebook com o celular apoiado à frente,
 * o nome e o resumo. O card inteiro leva para a página do segmento.
 */
export function CartaoNicho({ nicho }: { nicho: Nicho }) {
  const comTelas = Boolean(nicho.telasProntas);

  return (
    <Link
      href={`/${nicho.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-neutral-200 bg-white transition-[border-color,box-shadow] duration-300 hover:border-neutral-300 hover:shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)]"
    >
      {/* Prévia: os aparelhos sobem um pouco no hover */}
      <div aria-hidden="true" className="relative aspect-[5/4] overflow-hidden bg-fundo">
        <div className="absolute inset-x-[9%] bottom-[14%] transition-transform duration-500 ease-suave group-hover:-translate-y-[4%]">
          {/* Notebook */}
          <div className="w-[84%]">
            <div className="mx-auto w-[88%] rounded-t-[0.45rem] bg-principal p-[2%] pb-[3%]">
              <TelaAparelho
                tela={nicho.telas.notebook}
                mostrar={comTelas}
                sizes="(min-width: 1024px) 200px, (min-width: 640px) 28vw, 36vw"
                className="aspect-[16/10] rounded-[0.15rem]"
              />
            </div>
            <div className="h-[0.4rem] rounded-b-[0.4rem] bg-neutral-300" />
          </div>
          {/* Celular */}
          <div className="absolute -bottom-[8%] right-0 w-[26%] rounded-[16%/7.5%] bg-principal p-[2.2%] shadow-[0_12px_24px_-10px_rgb(0_0_0/0.45)]">
            <TelaAparelho
              tela={nicho.telas.celular}
              mostrar={comTelas}
              sizes="(min-width: 1024px) 70px, (min-width: 640px) 9vw, 12vw"
              className="aspect-[390/844] rounded-[13%/6%]"
            />
          </div>
        </div>
      </div>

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
