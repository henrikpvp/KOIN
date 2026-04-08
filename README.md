# KOIN - Gestão Financeira Inteligente

Uma aplicação web Full-Stack moderna e acessível para gestão financeira pessoal.

## Missão

KOIN nasceu da vontade de transformar a relação das pessoas com o dinheiro. Desenvolvido para ser a solução definitiva para quem se sente sobrecarregado com as contas de fim de mês, o KOIN entrega organização, clareza e cálculos precisos.

## Stack Tecnológica

### Frontend (`kfrontend/`)
- **React 18** + Vite
- **Tailwind CSS v4** com Glassmorphism
- **Recharts** para visualizações de dados
- **Lucide React** para ícones
- **VLibras Widget** para acessibilidade
- **Axios** para requisições HTTP
- Temas Dark/Light alternáveis

### Backend (`kbackend/`)
- **Fastify** - Framework web de alta performance
- **Prisma ORM** - Gerenciamento de banco de dados
- **SQLite** - Banco de dados local (dev.db)
- **Node.js** com suporte a ESModules e TypeScript via TSX
- **CORS** habilitado para desenvolvimento

## Como Começar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

#### 1. Clone o repositório
```bash
git clone <seu-repositorio>
cd KOIN
```

#### 2. Configure o Frontend
```bash
cd kfrontend
npm install
```

#### 3. Configure o Backend
```bash
cd ../kbackend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### Desenvolvimento

#### Terminal 1 - Backend (porta 3333)
```bash
cd kbackend
npm run dev
```

#### Terminal 2 - Frontend (porta 5173)
```bash
cd kfrontend
npm run dev
```

A aplicação será aberta automaticamente em `http://localhost:5173`.

## Recursos

### Dashboard Principal
- Resumo financeiro com 3 cards (Saldo, Receitas, Despesas)
- Gráfico de rosca interativo (Entradas vs Saídas)
- Lista de atividade recente (últimas 5 transações)
- Alternador de temas Dark/Light

### Gerenciamento de Transações
- Modal para adicionar nova transação
- Suporte para entradas e saídas
- Seleção de data
- Categorização

### Acessibilidade
- VLibras Widget integrado
- Design responsivo e intuitivo
- Compatível com celulares e tablets
- Cores de alto contraste

## Scripts Disponíveis

### Frontend
```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
```

### Backend
```bash
npm run dev              # Inicia com hot-reload (TSX)
npm run build            # Compila TypeScript
npm run start            # Inicia servidor compilado
npm run prisma:migrate   # Cria/executa migrations
npm run prisma:studio    # Abre Prisma Studio
```

## API Endpoints

### Transações
- `GET /transactions` - Listar todas as transações
- `GET /transactions/:id` - Obter transação por ID
- `POST /transactions` - Criar nova transação
- `PUT /transactions/:id` - Atualizar transação
- `DELETE /transactions/:id` - Deletar transação

### Utilidades
- `GET /health` - Verificar saúde do servidor
- `GET /summary` - Obter resumo financeiro

## Design System

### Cores
- **Dark Mode**: Azul marinho escuro (#0f172a), superfícies em gradientes suaves
- **Light Mode**: Cores nítidas e claras, garantindo boa legibilidade
- **Acentos**: Verde para entradas (#10b981), vermelho para saídas (#ef4444)

### Componentes
- Cards com efeito glassmorphism
- Modais animados com backdrop blur
- Animações de entrada suaves
- Transições de tema instantâneas

## Segurança

- CORS configurado para localhost
- Validações básicas de entrada
- Tratamento de erros na API
- Variáveis de ambiente seguras

## Responsividade

- Mobile-first design
- Breakpoints: SM (640px), MD (768px), LG (1024px)
- Touch-friendly inputs
- Adaptação de layout automática

## Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.

## Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

---

**KOIN** - Transformando a relação das pessoas com o dinheiro
