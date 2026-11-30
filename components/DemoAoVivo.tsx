import type { Demo } from "@/data/nichos";
import { Seta } from "./Botao";

/**
 * Demonstração publicada à parte, embutida na página.
 * No celular fica numa moldura de celular; a partir do tablet, numa janela de navegador.
 * O iframe só carrega quando a seção chega perto da tela (loading="lazy").
 */
export function DemoAoVivo({ demo, escuro = true }: { demo: Demo; escuro?: boolean }) {
  const endereco = demo.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div>
      <div className="mx-auto w-[min(100%,22rem)] rounded-celular bg-neutral-800 p-2.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] md:w-full md:rounded-notebook md:p-0">
        {/* Barra da janela (só a partir do tablet) */}
        <div className="hidden items-center gap-4 rounded-t-notebook border-b border-white/10 px-4 py-3 md:flex">
          <div aria-hidden="true" className="flex gap-1.5">
            <span className="size-3 rounded-full bg-neutral-600" />
            <span className="size-3 rounded-full bg-neutral-600" />
            <span className="size-3 rounded-full bg-neutral-600" />
          </div>
          <p className="mx-auto w-full max-w-md truncate rounded-md bg-neutral-900 px-3 py-1 text-center text-xs text-neutral-400">
            {endereco}
          </p>
          <span aria-hidden="true" className="w-12" />
        </div>
        <iframe
          src={demo.url}
          title={demo.nome}
          loading="lazy"
          className="block aspect-[390/780] w-full overflow-hidden rounded-tela-celular bg-white md:aspect-auto md:h-[min(78vh,760px)] md:rounded-none md:rounded-b-notebook"
        />
      </div>

      <p className="mt-6 text-center">
        <a
          href={demo.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline ${escuro ? "text-white" : "text-destaque"}`}
        >
          Abrir em tela cheia
          <Seta />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      </p>
    </div>
  );
}
