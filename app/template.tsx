import { AnimacoesDeEntrada } from "@/lib/animacoes";

// O template remonta a cada navegação, reiniciando as animações de entrada da nova página.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnimacoesDeEntrada />
      {children}
    </>
  );
}
