# Site RV Tech

Next.js (App Router) + React + TypeScript + Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Nome, frase, sócios, e-mail, telefone, Instagram, CNPJ | `data/empresa.ts` |
| Domínio do site (sitemap, robots, Open Graph) | variável `NEXT_PUBLIC_SITE_URL` (ex.: no `.env.local`) |
| Nichos e textos das páginas | `data/nichos.ts` (adicionar um item cria a página sozinho) |
| Cores, fonte e raios (tokens) | `app/globals.css`, bloco `@theme` |
| Envio do formulário de contato | `lib/contato.ts`, função `enviarContato` |
| Logo | `public/marca/` (recortes da arte original, sem redesenho) |

## Imagens para trocar

Substitua os arquivos mantendo o mesmo nome:

- `public/telas/<nicho>-notebook.png` e `<nicho>-detalhe.png`: 1440 x 900
- `public/telas/<nicho>-celular.png`: 780 x 1688
- `public/telas/inicio-notebook.png` e `inicio-celular.png`: telas da página inicial
- `public/socios/socio-1.png` e `socio-2.png`: 800 x 1000 (retrato)

Nichos: `barbearia`, `imobiliaria`, `pet-shop`, `clinica`, `mercado`, `automacao`.
