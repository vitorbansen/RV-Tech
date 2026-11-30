import Link from "next/link";
import { empresa, linkInstagram, linkTelefone } from "@/data/empresa";
import { automacao, segmentos } from "@/data/nichos";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function Rodape() {
  return (
    <footer className="border-t border-neutral-200 bg-fundo py-14 text-sm text-neutral-600">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="h-7 w-auto" />
            <p className="mt-4 max-w-xs leading-relaxed">{empresa.frase}</p>
            <p className="mt-2">{empresa.cidade}</p>
          </div>

          <nav aria-label="Soluções">
            <h2 className="font-medium text-texto">Soluções</h2>
            <ul className="mt-4 space-y-2.5">
              {[...segmentos, automacao].map((n) => (
                <li key={n.slug}>
                  <Link href={`/${n.slug}`} className="hover:text-texto">
                    {n.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-medium text-texto">Contato</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`mailto:${empresa.email}`} className="break-all hover:text-texto">
                  {empresa.email}
                </a>
              </li>
              <li>
                <a href={linkTelefone()} className="hover:text-texto">
                  {empresa.telefone}
                </a>
              </li>
              <li>
                <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="hover:text-texto">
                  Instagram {empresa.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {empresa.nome} · CNPJ {empresa.cnpj}
          </p>
          <Link href="/privacidade" className="hover:text-texto">
            Política de privacidade
          </Link>
        </div>
      </Container>
    </footer>
  );
}
