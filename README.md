<div align="center">
  <h1>🛍️ E-Commerce</h1>
  <p>Plataforma de e-commerce moderna construída com Next.js</p>
</div>

## 🚀 Tecnologias

### Core
- **[Next.js 16](https://nextjs.org/)** — Framework React com App Router, Server Components e API Routes
- **[React 19](https://react.dev/)** — Biblioteca para interfaces de usuário
- **[TypeScript 5](https://www.typescriptlang.org/)** — Tipagem estática e segurança

### Estilização
- **[Tailwind CSS 4](https://tailwindcss.com/)** — Utility-first CSS com PostCSS
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** — Combinação inteligente de classes Tailwind
- **[@tailwindcss/postcss](https://tailwindcss.com/)** — Plugin PostCSS para Tailwind v4

### Componentes e UI
- **[lucide-react](https://lucide.dev/)** — Ícones SVG open source
- **[Geist](https://vercel.com/font)** — Tipografia moderna da Vercel via `next/font/google`
- **[next/og](https://nextjs.org/)** — Geração dinâmica de Open Graph images com `ImageResponse`

### Validação
- **[Zod 4](https://zod.dev/)** — Validação de schemas runtime (env, params de API)

### Estado
- **React Context + useState** — Gerenciamento de estado do carrinho de compras

### API e Dados
- **Next.js API Routes** — Backend serverless (App Router)
- **Static JSON** — Dados de produtos em `data.json` (sem banco de dados externo)

### Qualidade
- **[ESLint 9](https://eslint.org/)** — Linting com `eslint-config-next`
- **[Cypress 15](https://www.cypress.io/)** — Testes E2E

### Infraestrutura
- **Next.js Build** — Compilação e otimização nativas
- **PostCSS** — Processamento de CSS
- **[Environment Variables](https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables)** — Configuração via Zod + `.env.local`

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── (store)/          # Route group — layout da loja
│   │   ├── (home)/       # Página inicial
│   │   ├── products/     # Detalhe do produto
│   │   └── search/       # Resultados de busca
│   ├── api/              # API Routes
│   │   ├── products/     # CRUD de produtos
│   │   └── search/       # Busca de produtos
│   └── layout.tsx        # Layout raiz
├── components/           # Componentes reutilizáveis
├── contexts/             # Contextos React (carrinho)
└── env.ts                # Schema de variáveis ambiente
```

## 🧪 Testes

```bash
# Abrir Cypress Test Runner
npx cypress open

# Executar testes E2E em modo headless
npx cypress run
```

## ⚙️ Variáveis de Ambiente

```env
NEXT_PUBLIC_API_BASE_URL="http://localhost:3000"
APP_URL="http://localhost:3000"
```

## 🖥️ Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Cria build de produção |
| `npm start` | Inicia servidor de produção |
| `npm run lint` | Executa ESLint |

---

<p align="center">Desenvolvido com Next.js e React</p>
