import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  prioridade?: boolean;
  sizes?: string;
};

/** Celular com a tela do sistema. Imagem esperada: 780 x 1688 (proporção de iPhone). */
export function MockupCelular({ src, alt, className = "", prioridade = false, sizes = "(min-width: 1024px) 280px, 45vw" }: Props) {
  return (
    <div className={`rounded-celular bg-principal p-[3.5%] shadow-[0_30px_60px_-25px_rgb(0_0_0/0.4)] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-tela-celular bg-neutral-200">
        <Image src={src} alt={alt} fill priority={prioridade} sizes={sizes} className="object-cover object-top" />
        <div className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-botao bg-principal" />
      </div>
    </div>
  );
}
