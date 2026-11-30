"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { linkContatoWhatsApp, type DadosContato } from "@/lib/contato";
import { Botao } from "./Botao";

type Campo = keyof DadosContato;
type Erros = Partial<Record<Campo, string>>;

const vazio: DadosContato = { nome: "", empresa: "", segmento: "", telefone: "", mensagem: "" };

function validar(d: DadosContato): Erros {
  const erros: Erros = {};
  if (d.nome.trim().length < 2) erros.nome = "Informe o seu nome.";
  if (!d.segmento) erros.segmento = "Escolha o segmento do seu negócio.";
  const digitos = d.telefone.replace(/\D/g, "");
  if (digitos.length < 10 || digitos.length > 11) erros.telefone = "Informe um telefone com DDD.";
  if (d.mensagem.trim().length < 10) erros.mensagem = "Conte um pouco mais sobre o que você precisa.";
  return erros;
}

/** Máscara simples de telefone: (47) 99999-9999 */
function formatarTelefone(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const campoClasse =
  "mt-2 block w-full rounded-campo border border-neutral-300 bg-white px-4 py-3 text-base text-texto transition-colors placeholder:text-neutral-500 hover:border-neutral-400 focus:border-destaque focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-destaque aria-[invalid=true]:border-texto";

type Props = { segmentos: string[] };

export function FormularioContato({ segmentos }: Props) {
  const id = useId();
  const [dados, setDados] = useState<DadosContato>(vazio);
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<"livre" | "enviado">("livre");
  const [linkEnviado, setLinkEnviado] = useState("");

  // Vindo de uma página de nicho (/?segmento=Barbearia#contato), já marca o segmento.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("segmento");
    if (s && segmentos.includes(s)) setDados((d) => ({ ...d, segmento: s }));
  }, [segmentos]);

  function alterar(campo: Campo, valor: string) {
    setDados((d) => ({ ...d, [campo]: campo === "telefone" ? formatarTelefone(valor) : valor }));
    if (erros[campo]) setErros((e) => ({ ...e, [campo]: undefined }));
  }

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const encontrados = validar(dados);
    setErros(encontrados);
    const primeiro = Object.keys(encontrados)[0];
    if (primeiro) {
      document.getElementById(`${id}-${primeiro}`)?.focus();
      return;
    }
    // Abre o WhatsApp com a mensagem pronta. Se o navegador bloquear a nova aba, abre na mesma.
    const link = linkContatoWhatsApp(dados);
    const aba = window.open(link, "_blank", "noopener,noreferrer");
    if (!aba) window.location.href = link;
    setLinkEnviado(link);
    setEstado("enviado");
    setDados(vazio);
  }

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-cartao bg-white p-8 sm:p-10">
        <h3 className="text-2xl font-semibold tracking-[-0.02em]">Agora é só enviar no WhatsApp.</h3>
        <p className="mt-3 leading-relaxed text-neutral-600">
          Abrimos o WhatsApp com a sua mensagem pronta. Confirme o envio por lá e a gente responde em seguida.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Botao href={linkEnviado} target="_blank" rel="noopener noreferrer">
            Abrir o WhatsApp de novo
          </Botao>
          <Botao variante="texto" onClick={() => setEstado("livre")}>
            Escrever outra mensagem
          </Botao>
        </div>
      </div>
    );
  }

  const rotulo = "text-sm font-medium text-texto";
  const erro = (campo: Campo) =>
    erros[campo] ? (
      <p id={`${id}-${campo}-erro`} className="mt-2 text-sm text-texto">
        <span aria-hidden="true" className="mr-1.5 inline-block size-1.5 -translate-y-px rounded-full bg-destaque" />
        {erros[campo]}
      </p>
    ) : null;
  const ariaCampo = (campo: Campo) => ({
    id: `${id}-${campo}`,
    "aria-invalid": erros[campo] ? true : undefined,
    "aria-describedby": erros[campo] ? `${id}-${campo}-erro` : undefined,
  });

  return (
    <form noValidate onSubmit={enviar} className="rounded-cartao bg-white p-6 sm:p-10" aria-label="Formulário de contato">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-nome`} className={rotulo}>
            Nome
          </label>
          <input
            {...ariaCampo("nome")}
            name="nome"
            autoComplete="name"
            className={campoClasse}
            value={dados.nome}
            onChange={(e) => alterar("nome", e.target.value)}
          />
          {erro("nome")}
        </div>

        <div>
          <label htmlFor={`${id}-empresa`} className={rotulo}>
            Empresa <span className="font-normal text-neutral-600">(opcional)</span>
          </label>
          <input
            {...ariaCampo("empresa")}
            name="empresa"
            autoComplete="organization"
            className={campoClasse}
            value={dados.empresa}
            onChange={(e) => alterar("empresa", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor={`${id}-segmento`} className={rotulo}>
            Segmento
          </label>
          <div className="relative mt-2">
            <select
              {...ariaCampo("segmento")}
              name="segmento"
              className={`${campoClasse} !mt-0 appearance-none pr-10`}
              value={dados.segmento}
              onChange={(e) => alterar("segmento", e.target.value)}
            >
              <option value="" disabled>
                Escolha uma opção
              </option>
              {segmentos.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Outro">Outro</option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-neutral-600"
              fill="none"
            >
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {erro("segmento")}
        </div>

        <div>
          <label htmlFor={`${id}-telefone`} className={rotulo}>
            Telefone com DDD
          </label>
          <input
            {...ariaCampo("telefone")}
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(47) 99999-9999"
            className={campoClasse}
            value={dados.telefone}
            onChange={(e) => alterar("telefone", e.target.value)}
          />
          {erro("telefone")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-mensagem`} className={rotulo}>
            Mensagem
          </label>
          <textarea
            {...ariaCampo("mensagem")}
            name="mensagem"
            rows={5}
            placeholder="Conte como o seu negócio funciona hoje e o que você gostaria de resolver."
            className={`${campoClasse} resize-y`}
            value={dados.mensagem}
            onChange={(e) => alterar("mensagem", e.target.value)}
          />
          {erro("mensagem")}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-neutral-600 sm:max-w-sm">
          Usamos esses dados só para responder ao seu contato. Veja a{" "}
          <a href="/privacidade" className="underline underline-offset-2 hover:text-texto">
            política de privacidade
          </a>
          .
        </p>
        <Botao type="submit" className="shrink-0">
          Pedir proposta pelo WhatsApp
        </Botao>
      </div>
    </form>
  );
}
