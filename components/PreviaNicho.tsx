import type { ReactNode } from "react";

/*
  Mini telas desenhadas para os cards da primeira tela. Não dependem de imagem:
  cada uma mostra, em poucos elementos, o momento principal do sistema.
  Tudo é medido em "em" a partir do tamanho do card (unidade cqw), então a
  prévia encolhe junto com o card no celular.
*/

function Painel({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="w-[82%] rounded-[0.9em] bg-white p-[0.9em] shadow-[0_0.6em_1.6em_-0.8em_rgb(0_0_0/0.3)] ring-1 ring-black/5">
      <p className="text-[0.78em] font-medium text-neutral-500">{titulo}</p>
      <div className="mt-[0.6em]">{children}</div>
    </div>
  );
}

function Linha({ esquerda, direita, sub, forte = false }: { esquerda: string; direita?: ReactNode; sub?: string; forte?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-[0.6em] border-t border-neutral-100 py-[0.45em] first:border-t-0 first:pt-0">
      <div className="min-w-0">
        <p className={`truncate text-[0.9em] ${forte ? "font-semibold" : "font-medium"}`}>{esquerda}</p>
        {sub && <p className="truncate text-[0.75em] text-neutral-500">{sub}</p>}
      </div>
      {direita}
    </div>
  );
}

function Etiqueta({ children, tom = "neutro" }: { children: ReactNode; tom?: "neutro" | "destaque" | "escuro" }) {
  const tons = {
    neutro: "bg-neutral-100 text-neutral-600",
    destaque: "bg-destaque/10 text-destaque",
    escuro: "bg-principal text-white",
  };
  return <span className={`shrink-0 rounded-full px-[0.6em] py-[0.15em] text-[0.72em] font-medium ${tons[tom]}`}>{children}</span>;
}

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[1em] shrink-0 text-destaque" fill="none">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const previas: Record<string, ReactNode> = {
  barbearia: (
    <Painel titulo="Quarta, 26 · Rafael">
      <div className="grid grid-cols-3 gap-[0.4em]">
        {["15:00", "15:30", "16:30", "17:30", "18:00", "18:30"].map((h) => (
          <span
            key={h}
            className={`rounded-[0.45em] py-[0.4em] text-center text-[0.8em] font-medium ${
              h === "18:00" ? "bg-principal text-white" : "bg-fundo text-texto"
            }`}
          >
            {h}
          </span>
        ))}
      </div>
      <p className="mt-[0.7em] text-[0.78em] text-neutral-500">Corte e barba · 1 h</p>
    </Painel>
  ),

  restaurante: (
    <Painel titulo="Pedido 1019 · Entrega">
      <Linha esquerda="2x Combo 1" sub="Arroz, feijão, frango" direita={<Etiqueta tom="destaque">Novo</Etiqueta>} />
      <Linha esquerda="1x Suco de laranja" />
      <div className="mt-[0.5em] flex items-center justify-between">
        <span className="text-[0.95em] font-semibold">R$ 46,00</span>
        <span className="rounded-full bg-destaque px-[0.8em] py-[0.3em] text-[0.75em] font-medium text-white">Aceitar</span>
      </div>
    </Painel>
  ),

  imobiliaria: (
    <Painel titulo="3 imóveis encontrados">
      <div className="mb-[0.6em] flex flex-wrap gap-[0.3em]">
        <Etiqueta tom="escuro">Apartamento</Etiqueta>
        <Etiqueta>2 quartos</Etiqueta>
      </div>
      <Linha esquerda="Apto no Centro" sub="2 quartos · 68 m²" direita={<span className="text-[0.8em] font-semibold">R$ 2.100</span>} />
      <Linha esquerda="Apto no América" sub="2 quartos · 74 m²" direita={<span className="text-[0.8em] font-semibold">R$ 2.450</span>} />
    </Painel>
  ),

  "pet-shop": (
    <Painel titulo="Banho e tosa">
      <div className="flex items-center gap-[0.6em]">
        <span className="flex size-[2.2em] shrink-0 items-center justify-center rounded-full bg-fundo text-[0.95em] font-semibold">T</span>
        <div className="min-w-0">
          <p className="truncate text-[0.9em] font-semibold">Thor</p>
          <p className="truncate text-[0.75em] text-neutral-500">Porte médio · Golden</p>
        </div>
      </div>
      <div className="mt-[0.7em] flex items-center justify-between rounded-[0.5em] bg-fundo px-[0.6em] py-[0.45em]">
        <span className="text-[0.82em] font-medium">Sáb, 10:00</span>
        <Etiqueta tom="destaque">Confirmado</Etiqueta>
      </div>
    </Painel>
  ),

  clinica: (
    <Painel titulo="Consultas de amanhã">
      <Linha esquerda="09:00 · Ana P." direita={<Check />} />
      <Linha esquerda="09:30 · Carlos M." direita={<Etiqueta>Aguardando</Etiqueta>} />
      <Linha esquerda="10:00 · Júlia R." direita={<Check />} />
    </Painel>
  ),

  mercado: (
    <Painel titulo="Estoque baixo">
      {[
        ["Leite integral 1 L", "4 un", "w-[18%]"],
        ["Café 500 g", "7 un", "w-[30%]"],
      ].map(([nome, qtd, largura]) => (
        <div key={nome} className="py-[0.35em]">
          <div className="flex justify-between text-[0.82em]">
            <span className="truncate font-medium">{nome}</span>
            <span className="shrink-0 text-neutral-500">{qtd}</span>
          </div>
          <div className="mt-[0.3em] h-[0.35em] rounded-full bg-neutral-100">
            <div className={`h-full rounded-full bg-destaque ${largura}`} />
          </div>
        </div>
      ))}
      <p className="mt-[0.4em] text-[0.75em] text-neutral-500">Iogurte vence em 3 dias</p>
    </Painel>
  ),

  automacao: (
    <Painel titulo="Hoje, 08:00">
      <Linha esquerda="Relatório semanal" sub="Enviado para 4 pessoas" direita={<Check />} />
      <Linha esquerda="Planilha de vendas" sub="Gerada e salva" direita={<Check />} />
      <Linha esquerda="Cobranças do mês" sub="Amanhã, 09:00" direita={<Etiqueta>Agendado</Etiqueta>} />
    </Painel>
  ),
};

/** Prévia do card. Segmento sem mini tela própria não mostra nada. */
export function PreviaNicho({ slug }: { slug: string }) {
  return (
    <div aria-hidden="true" className="@container relative aspect-[5/4] overflow-hidden bg-fundo">
      <div className="absolute inset-0 flex items-center justify-center text-[max(9px,5.2cqw)] leading-snug text-texto transition-transform duration-500 ease-suave group-hover:-translate-y-[3%]">
        {previas[slug]}
      </div>
    </div>
  );
}
