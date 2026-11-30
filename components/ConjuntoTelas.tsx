import type { Tela } from "@/data/nichos";
import { MockupCelular } from "./MockupCelular";
import { MockupNotebook } from "./MockupNotebook";

type Props = { notebook: Tela; celular: Tela; prioridade?: boolean; className?: string };

/** Notebook com o celular apoiado à frente, no canto direito. */
export function ConjuntoTelas({ notebook, celular, prioridade = false, className = "" }: Props) {
  return (
    <div className={`relative pb-[6%] pr-[8%] ${className}`}>
      <MockupNotebook src={notebook.src} alt={notebook.alt} prioridade={prioridade} />
      <MockupCelular
        src={celular.src}
        alt={celular.alt}
        prioridade={prioridade}
        className="absolute bottom-0 right-0 w-[24%] min-w-[84px] p-[0.9%]"
      />
    </div>
  );
}
