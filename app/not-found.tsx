import { Botao } from "@/components/Botao";
import { Container } from "@/components/Container";

export default function NaoEncontrada() {
  return (
    <Container className="py-24 text-center sm:py-32">
      <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">Página não encontrada.</h1>
      <p className="mt-4 text-lg text-neutral-600">O endereço pode ter mudado ou não existir mais.</p>
      <Botao href="/" className="mt-8">
        Voltar para o início
      </Botao>
    </Container>
  );
}
