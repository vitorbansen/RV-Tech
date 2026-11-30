import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  prioridade?: boolean;
  sizes?: string;
  /** Use sobre fundo escuro: acrescenta um contorno para a moldura não sumir. */
  sobreEscuro?: boolean;
};

/** Notebook com a tela do sistema. Imagem esperada: 1440 x 900 (16:10). */
export function MockupNotebook({ src, alt, className = "", prioridade = false, sobreEscuro = false, sizes = "(min-width: 1024px) 900px, 100vw" }: Props) {
  return (
    <div className={`w-full ${className}`}>
      <div className={`mx-auto w-[88%] rounded-t-notebook bg-principal p-[1.6%] pb-[2.4%] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)] ${sobreEscuro ? "ring-1 ring-neutral-700" : ""}`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] bg-neutral-200">
          <Image src={src} alt={alt} fill priority={prioridade} sizes={sizes} className="object-cover object-top" />
        </div>
      </div>
      <div className="relative h-[0.9rem] rounded-b-[0.9rem] bg-neutral-300 sm:h-4">
        <div className="absolute left-1/2 top-0 h-[35%] w-[16%] -translate-x-1/2 rounded-b-md bg-neutral-400" />
      </div>
    </div>
  );
}
