import Image from "next/image";
import Link from "next/link";
import { Seta } from "@/components/Botao";
import { CartaoNicho } from "@/components/CartaoNicho";
import { Container } from "@/components/Container";
import { Etapas } from "@/components/Etapas";
import { FormularioContato } from "@/components/FormularioContato";
import { MockupNotebook } from "@/components/MockupNotebook";
import { Revelar } from "@/components/Revelar";
import { Secao, TituloSecao } from "@/components/Secao";
import { empresa, linkInstagram, linkTelefone, linkWhatsApp, mensagemProposta } from "@/data/empresa";
import { automacao, segmentos } from "@/data/nichos";
import { criarMetadata } from "@/lib/seo";

export const metadata = criarMetadata({
  titulo: `${empresa.nome} · ${empresa.frase}`,
  descricao: `${empresa.frase} Agendamento, gestão, estoque, sites e robôs de automação para barbearias, restaurantes, imobiliárias, pet shops, clínicas e mercados. ${empresa.cidade}.`,
  caminho: "/",
});

export default function Inicio() {
  const cartoes = [...segmentos, automacao];

  return (
    <>
      {/* Topo: escolha do segmento */}
      <section id="nichos" className="pb-20 pt-12 sm:pb-28 sm:pt-20">
        <Container>
          <Revelar className="max-w-2xl">
            <p className="text-base font-medium text-neutral-600">
              {empresa.nome} · {empresa.cidade}
            </p>
            <h1 className="mt-3 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-6xl">
              Qual é o seu negócio?
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-600 text-pretty sm:text-xl">
              Escolha o seu segmento e veja as telas do sistema feito para ele.
            </p>
          </Revelar>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {cartoes.map((n) => (
              <li key={n.slug}>
                <CartaoNicho nicho={n} />
              </li>
            ))}
            <li>
              <a
                href={linkWhatsApp(mensagemProposta())}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-48 flex-col justify-between rounded-[1.25rem] border border-dashed border-neutral-300 p-4 transition-colors duration-300 hover:border-texto sm:p-5"
              >
                <span className="text-lg font-semibold leading-snug tracking-[-0.015em] text-balance sm:text-xl">
                  Não achou o seu?
                </span>
                <span>
                  <span className="block text-sm leading-relaxed text-neutral-600">
                    Conte como o seu negócio funciona e a gente monta do seu jeito.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-destaque">
                    Chamar no WhatsApp
                    <Seta className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </Container>
      </section>

      {/* Como funciona */}
      <Secao id="como-funciona">
        <Revelar>
          <TituloSecao
            titulo="Como funciona a contratação."
            texto="Do primeiro contato ao sistema funcionando, você sabe o que vem em cada etapa."
          />
        </Revelar>
        <Etapas />
      </Secao>

      {/* Automações */}
      <Secao id="automacoes" tom="escuro" className="overflow-hidden">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Revelar>
            <TituloSecao escuro titulo={automacao.titulo} texto={automacao.problema.texto} />
            <dl className="mt-10 space-y-6">
              {automacao.recursos.map((grupo) => (
                <div key={grupo.titulo} className="border-t border-neutral-800 pt-5">
                  <dt className="font-medium text-white">{grupo.titulo}</dt>
                  <dd className="mt-1.5 leading-relaxed text-neutral-400">
                    {grupo.recursos.map((r) => r.texto).join(" ")}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/${automacao.slug}`}
              className="mt-10 inline-flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline"
            >
              Conhecer as automações
              <Seta />
            </Link>
          </Revelar>
          <Revelar>
            <MockupNotebook src={automacao.telas.notebook.src} alt={automacao.telas.notebook.alt} sobreEscuro />
          </Revelar>
        </div>
      </Secao>

      {/* Quem somos */}
      <Secao id="quem-somos" tom="branco">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Revelar>
            <TituloSecao
              titulo="Quem somos."
              texto={`A ${empresa.nome} é formada por ${empresa.socios.map((s) => s.nome).join(" e ")}, em ${empresa.cidade}. Você conversa direto com quem desenvolve o seu sistema, do começo ao fim.`}
            />
          </Revelar>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {empresa.socios.map((socio, i) => (
              <Revelar key={socio.nome} className={i === 1 ? "mt-10 sm:mt-16" : ""}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-cartao bg-neutral-200">
                    <Image
                      src={socio.foto}
                      alt={`Foto de ${socio.nome}`}
                      fill
                      sizes="(min-width: 1024px) 280px, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <span className="block font-medium">{socio.nome}</span>
                    <span className="text-sm text-neutral-600">Sócio</span>
                  </figcaption>
                </figure>
              </Revelar>
            ))}
          </div>
        </div>
      </Secao>

      {/* Contato */}
      <Secao id="contato">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <Revelar>
            <TituloSecao
              titulo="Fale com a gente."
              texto="Conte um pouco sobre o seu negócio. Respondemos com uma proposta feita para ele."
            />
            <dl className="mt-10 space-y-5 text-base">
              <div>
                <dt className="text-sm text-neutral-600">E-mail</dt>
                <dd className="mt-1">
                  <a href={`mailto:${empresa.email}`} className="break-all font-medium hover:text-destaque">
                    {empresa.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-600">Telefone</dt>
                <dd className="mt-1">
                  <a href={linkTelefone()} className="font-medium hover:text-destaque">
                    {empresa.telefone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-600">Instagram</dt>
                <dd className="mt-1">
                  <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-destaque">
                    {empresa.instagram}
                  </a>
                </dd>
              </div>
            </dl>
          </Revelar>
          <Revelar>
            <FormularioContato segmentos={segmentos.map((n) => n.nome).concat(automacao.nome)} />
          </Revelar>
        </div>
      </Secao>
    </>
  );
}
