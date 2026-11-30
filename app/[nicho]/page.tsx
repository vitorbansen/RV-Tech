import { notFound } from "next/navigation";
import { Botao } from "@/components/Botao";
import { ChamadaProposta } from "@/components/ChamadaProposta";
import { ConjuntoTelas } from "@/components/ConjuntoTelas";
import { Container } from "@/components/Container";
import { DemoAoVivo } from "@/components/DemoAoVivo";
import { MockupCelular } from "@/components/MockupCelular";
import { MockupNotebook } from "@/components/MockupNotebook";
import { Revelar } from "@/components/Revelar";
import { Secao, TituloSecao } from "@/components/Secao";
import { linkWhatsApp, mensagemProposta } from "@/data/empresa";
import { buscarNicho, nichos, type BlocoDeLista } from "@/data/nichos";
import { criarMetadata } from "@/lib/seo";

type Props = { params: Promise<{ nicho: string }> };

// Uma página por item de /data/nichos.ts. Endereços fora da lista dão 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return nichos.map((n) => ({ nicho: n.slug }));
}

export async function generateMetadata({ params }: Props) {
  const nicho = buscarNicho((await params).nicho);
  if (!nicho) return {};
  return criarMetadata({ titulo: nicho.titulo.replace(/\.$/, ""), descricao: nicho.descricaoSeo, caminho: `/${nicho.slug}` });
}

function Lista({ itens, escuro = false }: { itens: string[]; escuro?: boolean }) {
  return (
    <ul className="space-y-3">
      {itens.map((item) => (
        <li key={item} className="flex gap-3.5 leading-relaxed">
          <span aria-hidden="true" className={`mt-[0.6rem] size-1.5 shrink-0 rounded-full ${escuro ? "bg-white" : "bg-destaque"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Opcao({ opcao, destaque }: { opcao: BlocoDeLista; destaque: boolean }) {
  return (
    <div className={`rounded-cartao p-8 sm:p-10 ${destaque ? "bg-principal text-white" : "bg-fundo"}`}>
      <h3 className="text-2xl font-semibold tracking-[-0.02em]">{opcao.titulo}</h3>
      <p className={`mt-2 leading-relaxed ${destaque ? "text-neutral-300" : "text-neutral-600"}`}>{opcao.texto}</p>
      <div className="mt-7">
        <Lista itens={opcao.itens} escuro={destaque} />
      </div>
    </div>
  );
}

export default async function PaginaNicho({ params }: Props) {
  const nicho = buscarNicho((await params).nicho);
  if (!nicho) notFound();

  const linkProposta = linkWhatsApp(mensagemProposta(nicho.nome));

  return (
    <>
      {/* Topo */}
      <section className="overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
        <Container>
          <Revelar className="max-w-3xl">
            <p className="text-base font-medium text-neutral-600">{nicho.nome}</p>
            <h1 className="mt-3 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-6xl">
              {nicho.titulo}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 text-pretty sm:text-xl">{nicho.resumo}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Botao href={linkProposta} target="_blank" rel="noopener noreferrer">
                Pedir proposta
              </Botao>
              <Botao href={nicho.demo ? "#demo" : "#telas"} variante="secundario">
                {nicho.demo ? "Ver a demonstração" : "Ver as telas"}
              </Botao>
            </div>
          </Revelar>
          <Revelar className="mt-14 sm:mt-20">
            <ConjuntoTelas notebook={nicho.telas.notebook} celular={nicho.telas.celular} prioridade />
          </Revelar>
        </Container>
      </section>

      {/* Demonstração ao vivo (quando houver) */}
      {nicho.demo && (
        <Secao id="demo" tom="escuro">
          <Revelar>
            <TituloSecao titulo={nicho.demo.titulo} texto={nicho.demo.texto} escuro />
          </Revelar>
          <Revelar className="mt-12 sm:mt-16" lado="baixo">
            <DemoAoVivo demo={nicho.demo} />
          </Revelar>
        </Secao>
      )}

      {/* Problema do dia a dia */}
      <Secao tom="branco">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Revelar>
            <TituloSecao titulo={nicho.problema.titulo} texto={nicho.problema.texto} />
          </Revelar>
          <Revelar className="lg:pt-3">
            <p className="text-sm font-medium text-neutral-600">O que costuma acontecer</p>
            <div className="mt-5 text-lg">
              <Lista itens={nicho.problema.itens} />
            </div>
          </Revelar>
        </div>
      </Secao>

      {/* O que o sistema faz */}
      <Secao>
        <Revelar>
          <TituloSecao titulo="O que o sistema faz." />
        </Revelar>
        <div className="mt-14 space-y-14 sm:mt-16">
          {nicho.recursos.map((grupo) => (
            <Revelar key={grupo.titulo} className="grid gap-6 border-t border-neutral-300 pt-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
              <h3 className="text-xl font-semibold tracking-[-0.015em]">{grupo.titulo}</h3>
              <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {grupo.recursos.map((r) => (
                  <div key={r.titulo}>
                    <dt className="font-medium">{r.titulo}</dt>
                    <dd className="mt-1.5 leading-relaxed text-neutral-600">{r.texto}</dd>
                  </div>
                ))}
              </dl>
            </Revelar>
          ))}
        </div>
      </Secao>

      {/* Formatos de contratação (quando houver) */}
      {nicho.opcoes && (
        <Secao tom="branco">
          <Revelar>
            <TituloSecao titulo="Escolha o formato." texto="Comece pelo que faz sentido agora. Dá para ampliar depois." />
          </Revelar>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
            {nicho.opcoes.map((o, i) => (
              <Revelar key={o.titulo}>
                <Opcao opcao={o} destaque={i === nicho.opcoes!.length - 1} />
              </Revelar>
            ))}
          </div>
        </Secao>
      )}

      {/* Cuidado com dados (quando houver) */}
      {nicho.cuidado && (
        <Secao tom="branco">
          <div className="grid gap-12 rounded-cartao bg-fundo p-8 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <Revelar>
              <p className="text-sm font-medium text-destaque">LGPD</p>
              <h2 className="mt-3 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-balance sm:text-4xl">
                {nicho.cuidado.titulo}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-600">{nicho.cuidado.texto}</p>
            </Revelar>
            <Revelar className="text-lg lg:pt-9">
              <Lista itens={nicho.cuidado.itens} />
            </Revelar>
          </div>
        </Secao>
      )}

      {/* Telas em uso */}
      <Secao id="telas" tom="branco" className={nicho.opcoes || nicho.cuidado ? "!pt-0" : ""}>
        <Revelar>
          <TituloSecao titulo="As telas, como você vai usar." />
        </Revelar>
        <div className="mt-14 grid items-end gap-12 sm:mt-16 md:grid-cols-[1fr_minmax(0,15rem)] md:gap-10 lg:gap-16">
          <Revelar>
            <figure>
              <MockupNotebook src={nicho.telas.detalhe.src} alt={nicho.telas.detalhe.alt} />
              <figcaption className="mt-5 text-center text-sm text-neutral-600">{nicho.telas.detalhe.legenda}</figcaption>
            </figure>
          </Revelar>
          <Revelar>
            <figure className="mx-auto w-[58%] max-w-60 md:w-full">
              <MockupCelular src={nicho.telas.celular.src} alt={nicho.telas.celular.alt} />
              <figcaption className="mt-5 text-center text-sm text-neutral-600">{nicho.telas.celular.legenda}</figcaption>
            </figure>
          </Revelar>
        </div>
        <Revelar className="mt-14">
          <figure>
            <MockupNotebook src={nicho.telas.notebook.src} alt={nicho.telas.notebook.alt} className="mx-auto max-w-4xl" />
            <figcaption className="mt-5 text-center text-sm text-neutral-600">{nicho.telas.notebook.legenda}</figcaption>
          </figure>
        </Revelar>
      </Secao>

      {/* Demonstração secundária (quando houver) */}
      {nicho.demoExtra && (
        <Secao id="demo-site" className="border-t border-neutral-200">
          <Revelar>
            <p className="text-sm font-medium text-destaque">{nicho.demoExtra.rotulo}</p>
            <TituloSecao className="mt-3" titulo={nicho.demoExtra.titulo} texto={nicho.demoExtra.texto} />
          </Revelar>
          <Revelar className="mt-12 sm:mt-16" lado="baixo">
            <DemoAoVivo demo={nicho.demoExtra} escuro={false} />
          </Revelar>
        </Secao>
      )}

      <ChamadaProposta titulo={nicho.chamadaFinal} segmento={nicho.nome} />
    </>
  );
}
