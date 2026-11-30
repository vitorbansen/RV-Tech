import Image from "next/image";
import Link from "next/link";
import { empresa } from "@/data/empresa";
import logo from "@/public/marca/logo-horizontal.png";

/** Logo original da marca, sem redesenho. Fica sobre o fundo da marca (#F2F3F5). */
export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${empresa.nome}, página inicial`} className="inline-flex shrink-0 items-center rounded-md">
      <Image src={logo} alt={empresa.nome} priority className={className} />
    </Link>
  );
}
