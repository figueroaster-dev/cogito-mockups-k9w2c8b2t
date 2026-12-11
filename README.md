# Projeto Criado com o Skip

Este projeto foi criado de ponta a ponta com o [Skip](https://goskip.dev).

## 🚀 Stack Tecnológica

- **React 19** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool extremamente rápida
- **TypeScript** - Superset tipado do JavaScript
- **Shadcn UI** - Componentes reutilizáveis e acessíveis
- **Tailwind CSS** - Framework CSS utility-first
- **React Router** - Roteamento para aplicações React
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Validação de schemas TypeScript-first
- **Recharts** - Biblioteca de gráficos para React

## 📋 Pré-requisitos

- Node.js 18+
- npm

## 🔧 Instalação

```bash
npm install
```

## 💻 Scripts Disponíveis

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm start
# ou
npm run dev
```

Abre a aplicação em modo de desenvolvimento em [http://localhost:5173](http://localhost:5173).

### Build

```bash
# Build para produção
npm run build

# Build para desenvolvimento
npm run build:dev
```

Gera os arquivos otimizados para produção na pasta `dist/`.

### Preview

```bash
# Visualizar build de produção localmente
npm run preview
```

Permite visualizar a build de produção localmente antes do deploy.

### Linting e Formatação

```bash
# Executar linter
npm run lint

# Executar linter e corrigir problemas automaticamente
npm run lint:fix

# Formatar código com Oxfmt
npm run format
```

## 📁 Estrutura do Projeto

```
.
├── src/              # Código fonte da aplicação
├── public/           # Arquivos estáticos
├── dist/             # Build de produção (gerado)
├── node_modules/     # Dependências (gerado)
└── package.json      # Configurações e dependências do projeto
```

## 🎨 Componentes UI

Este template inclui uma biblioteca completa de componentes Shadcn UI baseados em Radix UI:

- Accordion
- Alert Dialog
- Avatar
- Button
- Checkbox
- Dialog
- Dropdown Menu
- Form
- Input
- Label
- Select
- Switch
- Tabs
- Toast
- Tooltip
- E muito mais...

## 📝 Ferramentas de Qualidade de Código

- **TypeScript**: Tipagem estática
- **Oxlint**: Linter extremamente rápido
- **Oxfmt**: Formatação automática de código

## 🔄 Workflow de Desenvolvimento

1. Instale as dependências: `npm install`
2. Inicie o servidor de desenvolvimento: `npm start`
3. Faça suas alterações
4. Verifique o código: `npm run lint`
5. Formate o código: `npm run format`
6. Crie a build: `npm run build`
7. Visualize a build: `npm run preview`

## 📦 Build e Deploy

Para criar uma build otimizada para produção:

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/` e estarão prontos para deploy.

## 🌐 Deploy no GitHub Pages

O repositório também publica em https://figueroaster-dev.github.io/cogito-mockups-k9w2c8b2t/
via GitHub Actions (workflow `.github/workflows/deploy-pages.yml`), executado a
cada push em `main`.

O passo `Prepare dist for GitHub Pages` (script `scripts/prepare-pages.mjs`)
roda após o `vite build` e faz duas coisas, sem tocar no build do preview do
Skip:

1. Reescreve as referências de assets do `dist/index.html` de caminhos
   absolutos (`/assets/...`, `/og-image.png`) para relativos (`./assets/...`),
   para funcionar no subcaminho do Pages;
2. Copia o `index.html` processado para `dist/404.html`, que é o fallback do
   GitHub Pages para rotas client-side — o react-router resolve a URL
   preservada e renderiza a rota interna (`/sales`, `/finance`, etc.).

A habilitação do Pages é um **passo manual único**, pois o GitHub não permite
que o workflow a habilite:

1. No repositório, vá em **Settings → Pages → Build and deployment → Source** e
   selecione **GitHub Actions**. Isso habilita o Pages.
2. Depois disso, o deploy roda automaticamente a cada push na `main`. Também é
   possível rodar manualmente em **Actions → Deploy to GitHub Pages → Run
   workflow**.

O step `actions/configure-pages@v5` (com `enablement: true`) é apenas um no-op
seguro quando o Pages já estiver habilitado. O job de deploy declara as
permissões `pages: write` e `id-token: write`.
