"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { linkWhatsApp, mensagemProposta } from "@/data/empresa";
import { automacao, segmentos } from "@/data/nichos";
import { Botao } from "./Botao";
import { Container } from "./Container";
import { Logo } from "./Logo";

const links = [
  ...segmentos.map((n) => ({ href: `/${n.slug}`, rotulo: n.nome })),
  { href: `/${automacao.slug}`, rotulo: automacao.nome },
];

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const caminho = usePathname();
  const idMenu = useId();

  useEffect(() => setAberto(false), [caminho]);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-fundo">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo className="h-6 w-auto sm:h-7" />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm text-neutral-700">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={caminho === l.href ? "page" : undefined}
                  className="transition-colors hover:text-texto aria-[current=page]:font-medium aria-[current=page]:text-texto"
                >
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Botao href={linkWhatsApp(mensagemProposta())} target="_blank" rel="noopener noreferrer" className="hidden !px-4 !py-2 text-sm sm:inline-flex">
            Pedir proposta
          </Botao>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md lg:hidden"
            aria-expanded={aberto}
            aria-controls={idMenu}
            onClick={() => setAberto((v) => !v)}
          >
            <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </Container>

      <div id={idMenu} hidden={!aberto} className="border-t border-neutral-200 bg-fundo lg:hidden">
        <Container className="pb-6 pt-2">
          <nav aria-label="Menu do celular">
            <ul className="divide-y divide-neutral-200">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-3.5 text-lg" aria-current={caminho === l.href ? "page" : undefined}>
                    {l.rotulo}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#como-funciona" className="block py-3.5 text-lg" onClick={() => setAberto(false)}>
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/#quem-somos" className="block py-3.5 text-lg" onClick={() => setAberto(false)}>
                  Quem somos
                </Link>
              </li>
            </ul>
          </nav>
          <Botao href={linkWhatsApp(mensagemProposta())} target="_blank" rel="noopener noreferrer" className="mt-4 w-full" onClick={() => setAberto(false)}>
            Pedir proposta
          </Botao>
        </Container>
      </div>
    </header>
  );
}
