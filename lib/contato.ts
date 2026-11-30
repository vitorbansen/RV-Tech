export type DadosContato = {
  nome: string;
  empresa: string;
  segmento: string;
  telefone: string;
  mensagem: string;
};

/**
 * Envio do formulário de contato.
 *
 * Por enquanto só simula o envio. Para ligar de verdade, troque o corpo desta
 * função por uma chamada ao serviço escolhido (rota em /app/api, serviço de
 * e-mail, planilha etc.). Se der erro, lance uma exceção: o formulário mostra
 * a mensagem de falha sozinho.
 */
export async function enviarContato(dados: DadosContato): Promise<void> {
  await new Promise((resolver) => setTimeout(resolver, 600));
  if (process.env.NODE_ENV === "development") {
    console.info("[contato] dados que seriam enviados:", dados);
  }
}
