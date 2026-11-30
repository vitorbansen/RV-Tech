import { Container } from "@/components/Container";
import { empresa } from "@/data/empresa";
import { criarMetadata } from "@/lib/seo";

export const metadata = criarMetadata({
  titulo: "Política de privacidade",
  descricao: `Como a ${empresa.nome} trata os dados pessoais enviados pelo site, de acordo com a LGPD.`,
  caminho: "/privacidade",
});

const atualizacao = "22 de novembro de 2026";

export default function Privacidade() {
  return (
    <Container estreito className="py-16 sm:py-24">
      <h1 className="text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl">Política de privacidade</h1>
      <p className="mt-4 text-neutral-600">Última atualização: {atualizacao}</p>

      <div className="mt-12 space-y-10 text-lg leading-relaxed text-neutral-700 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-[-0.015em] [&_h2]:text-texto [&_li]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-6">
        <section>
          <h2>Quem somos</h2>
          <p>
            Este site é da {empresa.nome}, CNPJ {empresa.cnpj}, com sede em {empresa.cidade}. Somos responsáveis pelos dados
            pessoais enviados por aqui, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>
        </section>

        <section>
          <h2>Quais dados coletamos</h2>
          <p>Só os que você preenche no formulário de contato:</p>
          <ul>
            <li>nome;</li>
            <li>nome da empresa;</li>
            <li>segmento do negócio;</li>
            <li>telefone;</li>
            <li>a mensagem que você escrever.</li>
          </ul>
        </section>

        <section>
          <h2>Para que usamos</h2>
          <p>
            Para responder ao seu contato, entender o que você precisa e enviar uma proposta. Não usamos esses dados para outra
            finalidade e não os vendemos.
          </p>
        </section>

        <section>
          <h2>Com quem compartilhamos</h2>
          <p>
            Apenas com serviços necessários para o funcionamento do site e da nossa comunicação, como hospedagem e e-mail, que
            também precisam proteger esses dados.
          </p>
        </section>

        <section>
          <h2>Por quanto tempo guardamos</h2>
          <p>
            Pelo tempo necessário para o atendimento e a proposta. Se não houver contratação, os dados são apagados quando deixarem
            de ser necessários ou quando você pedir.
          </p>
        </section>

        <section>
          <h2>Cookies</h2>
          <p>Este site não usa cookies de publicidade nem de rastreamento.</p>
        </section>

        <section>
          <h2>Seus direitos</h2>
          <p>
            Você pode, a qualquer momento, pedir para confirmar se temos dados seus, acessar, corrigir, apagar ou saber com quem
            foram compartilhados, entre os demais direitos do artigo 18 da LGPD.
          </p>
        </section>

        <section>
          <h2>Como falar com a gente</h2>
          <p>
            Envie um e-mail para{" "}
            <a href={`mailto:${empresa.email}`} className="break-all font-medium text-destaque underline-offset-4 hover:underline">
              {empresa.email}
            </a>
            . Respondemos o mais rápido possível.
          </p>
        </section>
      </div>
    </Container>
  );
}
