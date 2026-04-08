# KOIN - Instruções do Projeto

## Visão Geral
KOIN é uma aplicação web Full-Stack para gestão financeira pessoal, focada em acessibilidade e UX intuitiva.

## Estrutura do Projeto

```
KOIN/
├── kfrontend/              # Aplicação React + Vite
│   ├── src/
│   │   ├── App.jsx        # Componente principal (dashboard)
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Estilos globais
│   ├── index.html         # HTML com VLibras Widget
│   ├── vite.config.js     # Configuração Vite
│   ├── tailwind.config.js # Configuração Tailwind
│   ├── postcss.config.js  # Configuração PostCSS
│   └── package.json
│
├── kbackend/               # Aplicação Fastify
│   ├── src/
│   │   └── server.js      # Servidor Fastify (rotas CRUD)
│   ├── prisma/
│   │   └── schema.prisma  # Schema do banco de dados
│   ├── tsconfig.json      # Configuração TypeScript
│   ├── .env               # Variáveis de ambiente
│   └── package.json
│
├── README.md              # Documentação do projeto
└── .gitignore             # Git ignore global

```

## Como Executar

### 1. Instalar Dependências

**Frontend:**
```bash
cd kfrontend
npm install
```

**Backend:**
```bash
cd kbackend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### 2. Iniciar em Desenvolvimento

**Terminal 1 - Backend:**
```bash
cd kbackend
npm run dev
```
Rodará em: `http://localhost:3333`

**Terminal 2 - Frontend:**
```bash
cd kfrontend
npm run dev
```
Rodará em: `http://localhost:5173`

## Stack Tecnológica

### Frontend
- React 18 (Component-based)
- Vite (Build rápido)
- Tailwind CSS v4 (Utility-first, Glassmorphism)
- Recharts (Gráficos interativos)
- Lucide React (Ícones SVG)
- Axios (HTTP client)
- VLibras (Acessibilidade - LIBRAS)

### Backend
- Fastify (Web framework performático)
- Prisma ORM (Type-safe DB)
- SQLite (Dev database)
- TSX (TypeScript/ESM runner)
- CORS habilitado

## Features Implementadas

### Frontend (App.jsx)
1. **Header Sticky**
   - Logo com ícone de carteira (Wallet)
   - Botão "Nova Transação"
   - Toggle de temas (Sol/Lua)

2. **Cards de Resumo**
   - Saldo Total (Azul)
   - Receitas (Verde)
   - Despesas (Vermelho)
   - Efeito glassmorphism com ícones

3. **Dashboard Principal**
   - Gráfico de Rosca (Recharts) - Entradas vs Saídas
   - Lista de Atividade Recente (últimas 5 transações)
   - Cards com hover effects

4. **Modal de Transação**
   - Formulário com Descrição, Valor, Tipo, Data
   - Backdrop com blur intenso
   - Animações suaves de entrada

5. **Tema Dark/Light**
   - Toggle via data-attribute `data-theme`
   - Transições suaves de cores (300ms)
   - Paleta PT-BR

### Backend (server.js)
1. **CRUD de Transações**
   - POST /transactions (criar)
   - GET /transactions (listar todas)
   - GET /transactions/:id (obter uma)
   - PUT /transactions/:id (atualizar)
   - DELETE /transactions/:id (deletar)

2. **Endpoints Utilitários**
   - GET /health (verificar saúde)
   - GET /summary (resumo financeiro)

3. **Validações**
   - Campos obrigatórios
   - Tipos válidos (entrada/saida)
   - Tratamento de erros

## Próximos Passos Recomendados

1. **Melhorias no Frontend**
   - Conectar Axios ao backend (substituir mock data)
   - Adicionar carregamento e skeletons
   - Implementar filters/search
   - Adicionar mais gráficos

2. **Melhorias no Backend**
   - Autenticação (JWT)
   - Categorias de transações
   - Relatórios por período
   - Validações mais robustas

3. **DevOps**
   - Configurar CI/CD
   - Docker setup
   - Deploy (Vercel/Railway/Render)

## Responsividade

- Mobile-first design
- Breakpoints: SM (640px), MD (768px), LG (1024px)
- Todos os componentes responsivos

## Acessibilidade

- VLibras Widget integrado (LIBRAS)
- Cores com alto contraste
- Inputs rotulados corretamente
- Navegação por teclado suportada

## Variáveis de Ambiente

**Backend (.env)**
```
DATABASE_URL="file:./dev.db"
PORT=3333
HOST=0.0.0.0
NODE_ENV=development
```

## Troubleshooting

**Erro 'Cannot find module'**
- Execute `npm install` novamente
- Delete `node_modules` e `.lock` file

**Erro ao conectar ao backend**
- Verifique se CORS está habilitado
- Confirme que backend roda em http://localhost:3333

**Database locked**
- Delete `dev.db` e migre novamente: `npx prisma migrate dev`

## Recursos Úteis

- Tailwind: https://tailwindcss.com/docs
- Prisma: https://www.prisma.io/docs
- Fastify: https://www.fastify.io/docs
- Recharts: https://recharts.org
- VLibras: https://vlibras.gov.br

---

Desenvolvido para transformar a relação das pessoas com o dinheiro
