/*
  Todos os nichos do site ficam aqui.
  Para criar uma página nova, adicione um objeto nesta lista com um `slug`
  novo e coloque as imagens em /public/telas/ com os nomes indicados em `telas`.
  A página, o menu, o formulário e o sitemap se atualizam sozinhos.
*/

export type Tela = {
  /** Caminho dentro de /public. Troque o arquivo mantendo o mesmo nome. */
  src: string;
  /** Texto alternativo: descreva o que aparece na tela. */
  alt: string;
  legenda: string;
};

export type Recurso = { titulo: string; texto: string };

export type GrupoDeRecursos = { titulo: string; recursos: Recurso[] };

export type BlocoDeLista = { titulo: string; texto: string; itens: string[] };

/** Demonstração publicada à parte, mostrada dentro da página. */
export type Demo = {
  url: string;
  titulo: string;
  texto: string;
  /** Nome da demo, usado no título da janela e para leitores de tela. */
  nome: string;
};


export type Nicho = {
  slug: string;
  /** Nome curto, usado no menu, na lista da página inicial e no formulário. */
  nome: string;
  /** "nicho" aparece na lista de segmentos; "automacao" tem seção própria. */
  categoria: "nicho" | "automacao";
  titulo: string;
  resumo: string;
  /** Descrição para o Google e para o compartilhamento. */
  descricaoSeo: string;
  problema: BlocoDeLista;
  recursos: GrupoDeRecursos[];
  /** Opções de contratação, quando houver mais de um formato. */
  opcoes?: BlocoDeLista[];
  /** Destaque extra (ex.: cuidado com dados sensíveis na clínica). */
  cuidado?: BlocoDeLista;
  /** Demonstração principal do sistema, logo depois do topo (opcional). */
  demo?: Demo;
  /** Demonstração secundária, no fim da página (ex.: site de apresentação). */
  demoExtra?: Demo & { rotulo: string };
  /** true quando as imagens de /public/telas/ já são as telas de verdade (sem isso, os cards mostram a tela em branco). */
  telasProntas?: boolean;
  telas: {
    notebook: Tela;
    celular: Tela;
    detalhe: Tela;
  };
  chamadaFinal: string;
};

function telas(
  slug: string,
  textos: { notebook: [string, string]; celular: [string, string]; detalhe: [string, string] },
): Nicho["telas"] {
  return {
    notebook: { src: `/telas/${slug}-notebook.png`, alt: textos.notebook[0], legenda: textos.notebook[1] },
    celular: { src: `/telas/${slug}-celular.png`, alt: textos.celular[0], legenda: textos.celular[1] },
    detalhe: { src: `/telas/${slug}-detalhe.png`, alt: textos.detalhe[0], legenda: textos.detalhe[1] },
  };
}

export const nichos: Nicho[] = [
  {
    slug: "barbearia",
    nome: "Barbearia",
    categoria: "nicho",
    titulo: "Agenda e gestão para a sua barbearia.",
    resumo: "O cliente marca sozinho pelo celular e a equipe acompanha tudo em um painel.",
    descricaoSeo:
      "Programa de agendamento e gestão para barbearias: agenda online, planos de assinatura, promoções e painel com a agenda de cada barbeiro.",
    problema: {
      titulo: "Menos tempo no WhatsApp, mais tempo na cadeira.",
      texto:
        "Boa parte do dia vai embora respondendo mensagem para marcar, remarcar e confirmar horário. Quando a agenda fica no caderno ou na memória, aparecem horários duplicados e buracos no meio da tarde.",
      itens: [
        "Mensagens de agendamento chegando no meio do corte",
        "O mesmo horário marcado duas vezes para o mesmo barbeiro",
        "Planos de assinatura controlados de cabeça ou em planilha",
        "Pouca clareza sobre quem atende o quê e quando",
      ],
    },
    recursos: [
      {
        titulo: "Para o cliente",
        recursos: [
          {
            titulo: "Agenda online",
            texto: "Escolhe o barbeiro, o serviço, o dia e o horário livre, sem precisar chamar ninguém.",
          },
          { titulo: "Entrada simples", texto: "Acessa com o número do celular ou com o e-mail." },
          {
            titulo: "Planos e promoções",
            texto: "Vê os planos de assinatura e as promoções da casa na hora de marcar.",
          },
        ],
      },
      {
        titulo: "Para a barbearia",
        recursos: [
          { titulo: "Agenda de cada barbeiro", texto: "O dia de cada profissional em uma tela, com os horários ocupados e livres." },
          { titulo: "Almoço e folga", texto: "Bloqueie horários de almoço, folgas e imprevistos para ninguém marcar neles." },
          {
            titulo: "Cadastros",
            texto: "Serviços, barbeiros e horários de funcionamento organizados do jeito da sua casa.",
          },
          { titulo: "Planos de assinatura", texto: "Crie e acompanhe os planos e as promoções em um lugar só." },
        ],
      },
    ],
    telas: telas("barbearia", {
      notebook: ["Painel da barbearia com a agenda do dia separada por barbeiro", "Painel com a agenda do dia de cada barbeiro."],
      celular: ["Tela do celular em que o cliente escolhe barbeiro, serviço e horário", "O cliente escolhe barbeiro, serviço e horário."],
      detalhe: ["Tela de cadastro de serviços e horários da barbearia", "Cadastro de serviços, barbeiros e horários."],
    }),
    chamadaFinal: "Vamos organizar a agenda da sua barbearia?",
  },
  {
    slug: "restaurante",
    nome: "Restaurante",
    categoria: "nicho",
    titulo: "Delivery próprio, com a cara do seu restaurante.",
    resumo: "O cliente monta o pedido pelo celular e a equipe acompanha tudo em um painel.",
    descricaoSeo:
      "Plataforma própria de delivery para restaurantes: cardápio digital com a identidade da casa, montagem de marmitas e combos, pagamento por Pix, cartão ou dinheiro e painel de pedidos para a equipe.",
    problema: {
      titulo: "Pedido pelo WhatsApp não escala na hora do almoço.",
      texto:
        "Quando o pedido chega por mensagem, alguém precisa anotar item por item, conferir endereço, calcular troco e avisar a cozinha. Na correria, sempre escapa alguma coisa.",
      itens: [
        "Pedidos anotados à mão a partir das mensagens",
        "Cardápio do dia mandado em foto, todo dia",
        "Endereço, pagamento e troco perguntados de novo a cada pedido",
        "Página de pedidos no modelo de outra plataforma, sem a cara da casa",
      ],
    },
    recursos: [
      {
        titulo: "Para o cliente",
        recursos: [
          {
            titulo: "Cardápio digital",
            texto: "Logotipo, cores e o prato da casa na primeira tela, com o cardápio de hoje logo abaixo.",
          },
          {
            titulo: "Montagem do prato",
            texto: "As opções do dia em listas simples, com limite por grupo, adicionais e combos.",
          },
          { titulo: "Entrega ou retirada", texto: "Pagamento por Pix, cartão ou dinheiro, com troco calculado." },
          { titulo: "Acompanhamento", texto: "O cliente vê quando o pedido está em preparo e quando saiu." },
        ],
      },
      {
        titulo: "Para o restaurante",
        recursos: [
          { titulo: "Painel de pedidos", texto: "Colunas por etapa, tempo de espera e aviso sonoro quando entra um pedido." },
          { titulo: "Cardápio do dia", texto: "Pratos e acompanhamentos ligados e desligados com um toque." },
          {
            titulo: "Visão geral",
            texto: "Faturamento do dia, produtos mais pedidos e formas de pagamento.",
          },
          { titulo: "Comanda pronta", texto: "Cliente, itens, endereço e pagamento organizados para imprimir." },
        ],
      },
    ],
    telasProntas: true,
    telas: telas("restaurante", {
      notebook: [
        "Painel do restaurante com o faturamento do dia, gráfico de vendas e pedidos em andamento",
        "Visão geral do dia no painel.",
      ],
      celular: [
        "Primeira tela do cardápio digital no celular, com o botão para montar a marmita",
        "O cliente monta o pedido pelo celular.",
      ],
      detalhe: ["Tela de pedidos separados em colunas: novos, em preparo e entrega", "Pedidos separados por etapa."],
    }),
    demo: {
      url: "https://demo-delivery-rho.vercel.app/",
      nome: "Demonstração do delivery para restaurantes",
      titulo: "Faça um pedido de teste.",
      texto:
        "Monte a marmita, escolha os acompanhamentos e siga até o fim do pedido. É uma demonstração, com cardápio, preços e logo de exemplo.",
    },
    demoExtra: {
      url: "https://demo-restaurante-brasa-nine.vercel.app/",
      nome: "Brasa, site de demonstração de uma hamburgueria",
      rotulo: "Site de apresentação",
      titulo: "E o site da casa, se quiser ir além.",
      texto:
        "Um exemplo para uma hamburgueria: o cliente rola a página e vê o lanche se montar, camada por camada. Uma vitrine que já prepara o caminho para o pedido.",
    },
    chamadaFinal: "Vamos colocar o delivery do seu restaurante no ar?",
  },
  {
    slug: "imobiliaria",
    nome: "Imobiliária",
    categoria: "nicho",
    titulo: "Gestão de imóveis e captação de clientes pelo site.",
    resumo: "Seus imóveis bem apresentados e cada interessado chegando direto no painel.",
    descricaoSeo:
      "Sistema para imobiliárias: cadastro de imóveis com fotos, busca com filtros, página de cada imóvel e contatos de interessados reunidos em um painel.",
    problema: {
      titulo: "Imóvel bom parado porque ninguém encontra.",
      texto:
        "Fotos espalhadas em pastas, anúncios desatualizados e contatos chegando por vários canais. Sem um lugar só, fica difícil responder rápido quem demonstrou interesse.",
      itens: [
        "Fotos e informações dos imóveis espalhadas",
        "Site desatualizado ou difícil de mexer",
        "Interessados que se perdem entre e-mail, telefone e mensagem",
        "Pouca visão de quais imóveis estão gerando procura",
      ],
    },
    recursos: [
      {
        titulo: "No site",
        recursos: [
          { titulo: "Busca com filtros", texto: "O visitante filtra por tipo, bairro, número de quartos e outras características." },
          { titulo: "Página de cada imóvel", texto: "Fotos, descrição e informações principais em uma página própria, fácil de compartilhar." },
          { titulo: "Formulário de interesse", texto: "Quem gostou do imóvel deixa o contato ali mesmo." },
        ],
      },
      {
        titulo: "No painel",
        recursos: [
          { titulo: "Cadastro de imóveis", texto: "Inclua, edite e retire imóveis com as fotos, sem depender de ninguém." },
          { titulo: "Contatos recebidos", texto: "Cada interesse chega no painel já com o imóvel de origem." },
          { titulo: "Gestão em um lugar só", texto: "Imóveis e contatos lado a lado para a equipe acompanhar." },
        ],
      },
    ],
    telas: telas("imobiliaria", {
      notebook: ["Página de busca de imóveis com filtros e lista de resultados", "Busca de imóveis com filtros."],
      celular: ["Página de um imóvel no celular, com fotos e botão de interesse", "Página do imóvel no celular."],
      detalhe: ["Painel da imobiliária com a lista de contatos recebidos", "Contatos de interessados no painel."],
    }),
    chamadaFinal: "Vamos colocar seus imóveis para trabalhar por você?",
  },
  {
    slug: "pet-shop",
    nome: "Pet shop",
    categoria: "nicho",
    titulo: "Site e agenda de banho e tosa para o seu pet shop.",
    resumo: "Um site para ser encontrado e, se quiser, a agenda de banho e tosa junto.",
    descricaoSeo:
      "Site de apresentação para pet shops, com opção de agenda online de banho e tosa: cadastro do pet, horários disponíveis e painel da equipe.",
    problema: {
      titulo: "Quem procura um pet shop na internet precisa achar o seu.",
      texto:
        "Sem um site, o cliente novo não encontra seus serviços e horários. E quando o banho e tosa é marcado por recado, a equipe perde tempo confirmando porte, raça e horário.",
      itens: [
        "Pouca presença para quem procura pelo celular",
        "Agendamentos anotados em papel ou em mensagens",
        "Informações do pet repetidas a cada visita",
        "Dificuldade de ver o dia da equipe de uma vez",
      ],
    },
    opcoes: [
      {
        titulo: "Site de apresentação",
        texto: "Para quem quer ser encontrado e receber contatos.",
        itens: ["Serviços, fotos e localização", "Formas de contato em destaque", "Formulário para novos clientes"],
      },
      {
        titulo: "Site com agenda de banho e tosa",
        texto: "Tudo do site de apresentação, mais a agenda online.",
        itens: [
          "Cadastro do pet com porte e raça",
          "Horários disponíveis para o tutor escolher",
          "Painel da equipe com os atendimentos do dia",
        ],
      },
    ],
    recursos: [
      {
        titulo: "Para o tutor",
        recursos: [
          { titulo: "Cadastro do pet", texto: "Nome, porte e raça ficam salvos para as próximas vezes." },
          { titulo: "Horários disponíveis", texto: "Escolhe o dia e o horário livre direto pelo celular." },
        ],
      },
      {
        titulo: "Para a equipe",
        recursos: [
          { titulo: "Painel do dia", texto: "Todos os banhos e tosas marcados, com as informações de cada pet." },
          { titulo: "Horários de atendimento", texto: "Defina os horários e a quantidade de atendimentos do jeito da loja." },
        ],
      },
    ],
    telas: telas("pet-shop", {
      notebook: ["Página inicial do site do pet shop com serviços e contato", "Site de apresentação do pet shop."],
      celular: ["Tela do celular com a escolha de horário para banho e tosa", "Agendamento de banho e tosa pelo celular."],
      detalhe: ["Painel da equipe com os atendimentos de banho e tosa do dia", "Painel da equipe com o dia."],
    }),
    chamadaFinal: "Vamos colocar o seu pet shop na internet?",
  },
  {
    slug: "clinica",
    nome: "Clínica",
    categoria: "nicho",
    titulo: "Agendamento de pacientes e gestão da clínica.",
    resumo: "Agenda por profissional, confirmação de consultas e controle de faltas.",
    descricaoSeo:
      "Sistema de agendamento para clínicas: agenda por profissional, cadastro de pacientes, confirmação de consultas e controle de faltas, com cuidado no tratamento de dados (LGPD).",
    problema: {
      titulo: "A recepção não pode passar o dia no telefone.",
      texto:
        "Confirmar consulta por consulta, remarcar, encaixar e ainda acompanhar quem faltou toma o dia da recepção. E as informações dos pacientes pedem cuidado redobrado.",
      itens: [
        "Agenda de vários profissionais em lugares diferentes",
        "Confirmações feitas uma a uma",
        "Faltas que só aparecem quando o horário já passou",
        "Dados de pacientes guardados sem controle de acesso",
      ],
    },
    recursos: [
      {
        titulo: "Agenda",
        recursos: [
          { titulo: "Agenda por profissional", texto: "Cada profissional com os seus dias, horários e intervalos." },
          { titulo: "Confirmação de consultas", texto: "Acompanhe quem já confirmou e quem ainda precisa de contato." },
          { titulo: "Controle de faltas", texto: "Registre as faltas e veja quais pacientes faltam com frequência." },
        ],
      },
      {
        titulo: "Pacientes",
        recursos: [
          { titulo: "Cadastro de pacientes", texto: "Dados de contato e informações do paciente organizados em um lugar só." },
          { titulo: "Acesso por pessoa", texto: "Cada pessoa da equipe entra com o próprio usuário e vê só o que precisa." },
        ],
      },
    ],
    cuidado: {
      titulo: "Dados de saúde tratados com o cuidado que a lei pede.",
      texto:
        "Informações de pacientes são dados sensíveis pela Lei Geral de Proteção de Dados (LGPD). Por isso o sistema é pensado para protegê-las desde o começo.",
      itens: [
        "Login individual para cada pessoa da equipe",
        "Acesso limitado ao que cada função precisa",
        "Conexão protegida e cópias de segurança",
        "Orientação sobre consentimento e uso das informações",
      ],
    },
    telas: telas("clinica", {
      notebook: ["Agenda da clínica com as consultas do dia separadas por profissional", "Agenda do dia por profissional."],
      celular: ["Tela do celular com a lista de consultas a confirmar", "Consultas a confirmar."],
      detalhe: ["Tela de cadastro de paciente no sistema da clínica", "Cadastro de paciente."],
    }),
    chamadaFinal: "Vamos conversar sobre a agenda da sua clínica?",
  },
  {
    slug: "mercado",
    nome: "Mercado",
    categoria: "nicho",
    titulo: "Controle de estoque para o seu mercado.",
    resumo: "Entrada e saída por código de barras, aviso de validade e estoque mínimo.",
    descricaoSeo:
      "Controle de estoque para mercados: entrada e saída de produtos, leitura por código de barras, estoque mínimo, aviso de validade e relatórios.",
    problema: {
      titulo: "Produto vencendo na prateleira e falta do que mais sai.",
      texto:
        "Sem controle, só se descobre que um produto acabou quando o cliente pergunta. E o que está perto do vencimento passa despercebido até virar prejuízo.",
      itens: [
        "Contagem de estoque feita no olho",
        "Produtos vencidos descobertos tarde demais",
        "Compras feitas sem saber o que realmente falta",
        "Pouca informação para decidir o que comprar",
      ],
    },
    recursos: [
      {
        titulo: "No dia a dia",
        recursos: [
          { titulo: "Entrada e saída de produtos", texto: "Registre o que chega e o que sai e saiba quanto tem de cada item." },
          { titulo: "Código de barras", texto: "Leia o código do produto para lançar mais rápido e com menos erro." },
        ],
      },
      {
        titulo: "Avisos e relatórios",
        recursos: [
          { titulo: "Estoque mínimo", texto: "Defina a quantidade mínima de cada produto e receba o aviso antes de faltar." },
          { titulo: "Aviso de validade", texto: "Veja com antecedência o que está perto de vencer." },
          { titulo: "Relatórios", texto: "Movimentação, itens parados e produtos que mais saem." },
        ],
      },
    ],
    telas: telas("mercado", {
      notebook: ["Painel de estoque com a lista de produtos e as quantidades", "Painel com o estoque de cada produto."],
      celular: ["Tela do celular lendo o código de barras de um produto", "Leitura por código de barras."],
      detalhe: ["Relatório de produtos com validade próxima", "Aviso de produtos perto do vencimento."],
    }),
    chamadaFinal: "Vamos colocar o estoque do seu mercado em ordem?",
  },
  {
    slug: "automacao",
    nome: "Automações",
    categoria: "automacao",
    titulo: "Robôs que fazem o trabalho repetitivo por você.",
    resumo: "E-mails, planilhas, PDFs e relatórios feitos sozinhos, no horário que você definir.",
    descricaoSeo:
      "Robôs de automação: envio automático de e-mails, leitura e geração de planilhas, PDFs e relatórios, e rotinas agendadas que rodam sozinhas.",
    problema: {
      titulo: "Tarefas que se repetem todos os dias.",
      texto:
        "Copiar dados de uma planilha para outra, montar o mesmo relatório toda semana, mandar o mesmo e-mail para uma lista. É trabalho importante, mas não precisa de uma pessoa fazendo à mão.",
      itens: [
        "Horas por semana em copiar e colar",
        "Relatórios montados manualmente, sempre do mesmo jeito",
        "E-mails de rotina enviados um por um",
        "Erros de digitação em tarefas repetitivas",
      ],
    },
    recursos: [
      {
        titulo: "E-mails",
        recursos: [
          { titulo: "Envio automático", texto: "Avisos, cobranças, lembretes e relatórios enviados sem ninguém apertar o botão." },
        ],
      },
      {
        titulo: "Arquivos",
        recursos: [
          { titulo: "Leitura de arquivos", texto: "O robô abre planilhas e documentos e pega as informações que importam." },
          { titulo: "Organização dos dados", texto: "Junta, separa, confere e ajusta as informações entre arquivos." },
          { titulo: "Geração de documentos", texto: "Cria planilhas, PDFs e relatórios prontos para enviar." },
        ],
      },
      {
        titulo: "Rotinas",
        recursos: [
          { titulo: "Rotinas agendadas", texto: "Tudo roda sozinho no dia e no horário definidos." },
        ],
      },
    ],
    telas: telas("automacao", {
      notebook: ["Planilha gerada automaticamente por um robô", "Relatório gerado pelo robô."],
      celular: ["E-mail automático recebido no celular com relatório em anexo", "E-mail automático com o relatório."],
      detalhe: ["Lista de rotinas agendadas com dia e horário de execução", "Rotinas agendadas."],
    }),
    chamadaFinal: "Qual tarefa da sua rotina poderia rodar sozinha?",
  },
];

export const segmentos = nichos.filter((n) => n.categoria === "nicho");
export const automacao = nichos.find((n) => n.categoria === "automacao")!;

export function buscarNicho(slug: string) {
  return nichos.find((n) => n.slug === slug);
}
