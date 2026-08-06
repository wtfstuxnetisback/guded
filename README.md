# Guded.Up - Site institucional

Codigo fonte em Next.js pronto para rodar localmente e publicar na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Depois abra:

```text
http://localhost:3000
```

## Build de producao

```bash
npm run build
npm run start
```

## Publicar na Vercel

1. Suba esta pasta para um repositorio no GitHub.
2. Na Vercel, clique em `Add New Project`.
3. Importe o repositorio.
4. Framework: `Next.js`.
5. Build command: `npm run build`.
6. Output directory: deixe vazio/padrao.
7. Configure as variaveis de ambiente se quiser usar dados reais.

## Variaveis de ambiente

Copie `.env.example` para `.env.local` para rodar localmente:

```bash
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
NEXT_PUBLIC_CONTACT_EMAIL=contato@guded.com.br
LEAD_WEBHOOK_URL=
```

Na Vercel, coloque essas mesmas variaveis em `Project Settings > Environment Variables`.

## Onde editar

- Dados da empresa: `src/data/site-config.ts`
- Projetos, portfolio e tours: `src/data/projects.ts`
- Copy e secoes da home: `src/components/sections/HomeSections.tsx`
- Formulario: `src/components/forms/LeadForm.tsx`
- Endpoint de leads: `app/api/leads/route.ts`
- Visual geral: `app/globals.css`

## Observacoes

Esta versao removeu arquivos especificos do ambiente Sites/Vinext, como `.openai`, `dist`, `worker`, `vite.config.ts`, `scripts/run-vinext.mjs`, `.wrangler` e `node_modules`. Ela foi preparada para o fluxo comum de Next.js/Vercel.
