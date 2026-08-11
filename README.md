# SIMED — Sistema de Monitoramento e Indicadores da Educação Municipal
**Prefeitura Municipal de Pindamonhangaba**  
**Secretaria Municipal de Educação | GT — Grupo de Trabalho de Indicadores e Equidade Educacional**

---

## 📌 Visão Geral do Sistema

O **SIMED (Sistema de Monitoramento e Indicadores da Educação Municipal)** é a plataforma oficial de Business Intelligence e apoio à gestão pedagógica de Pindamonhangaba. O sistema consolida dados oficiais do **IDEB (2019–2025)**, **SAEB**, **IFL (Indicador de Fluência Leitora)**, **INSE (Indicador de Nível Socioeconômico)** e dados territoriais por setores das **37 unidades escolares** da rede municipal.

### 📊 Principais Funcionalidades e Regras de Negócio Preservadas
- **Visão Geral & KPIs:** Diagnóstico consolidado da rede (Média IDEB 2025: **6,63**, superando a média regional da RMVale de **6,34**).
- **Análise por Setores:** Monitoramento dos 6 setores geográficos e pedagógicos da cidade.
- **Benchmarking Regional:** Análise comparativa entre os 36 municípios da Região Metropolitana do Vale do Paraíba (Pindamonhangaba em 7º lugar geral e top 3 entre cidades de médio/grande porte).
- **Matriz de Componentes Curriculares (LP x MAT):** Verificação auditada de 100% das unidades com Matemática (239,81) à frente de Língua Portuguesa (224,27), gerando um gap médio de +15,54 pontos.
- **Detalhamento Unidade por Unidade:** Ficha técnica completa de cada escola com relatórios e exportação.
- **Simulador de Metas 2027:** Ferramenta interativa de projeção de metas com base na série histórica e taxa de aprovação/rendimento.

---

## 📂 Arquitetura do Repositório (Padrão GitHub & Vercel)

```text
simed-pindamonhangaba/
├── .env.example                # Documentação das variáveis de ambiente
├── .gitignore                  # Regras de exclusão para Git/Vercel
├── README.md                   # Documentação do projeto e instruções de deploy
├── index.html                  # Ponto de entrada HTML com título institucional
├── metadata.json               # Metadados da aplicação
├── package.json                # Gerenciador de dependências e scripts Node.js
├── tsconfig.json               # Configuração do TypeScript (Strict Mode)
├── vercel.json                 # Configuração de rotas estáticas e rewrites Vercel
├── vite.config.ts              # Configuração do bundler Vite + Tailwind CSS
├── public/
│   └── brasao.png              # Asset do Brasão Municipal (caminho relativo estático)
├── api/
│   └── simed.ts                # Handler Serverless Vercel Node/Edge Functions
└── src/
    ├── App.tsx                 # Componente raiz da aplicação com roteamento de abas
    ├── main.tsx                # Bootstrap da aplicação React
    ├── index.css               # Estilos globais Tailwind CSS v4
    ├── types.ts                # Definições de Interfaces e Types TypeScript
    ├── config/
    │   └── prompts.ts          # Prompts de sistema e configurações institucionais
    ├── data/
    │   └── escolasData.ts      # Base de dados oficial consolidada das 37 escolas
    ├── utils/
    │   ├── saebCalculations.ts # Motores de cálculo de indicadores, médias e equidade
    │   ├── csvExport.ts        # Utilitário de exportação de dados consolidados em CSV
    │   └── pdfExport.ts        # Utilitário de geração de relatórios impressos/PDF
    └── components/
        ├── Header.tsx                 # Cabeçalho Institucional Oficial
        ├── KpiCards.tsx               # Cards de Indicadores da Rede
        ├── TabVisaoGeral.tsx          # Painel Principal e Filtros
        ├── TabSetores.tsx             # Análise Territorial dos Setores
        ├── TabBenchmarkingRegional.tsx # Comparativo Regional RMVale (36 cidades)
        ├── TabHistorico.tsx           # Série Histórica IDEB 2019-2025
        ├── TabComponentes.tsx         # Matriz LP x MAT e Painel de Auditoria
        ├── TabComparativo.tsx         # Comparativo Unidade vs. Rede
        ├── TabUnidades.tsx            # Lista de Unidades Escolares
        ├── TabSimulador.tsx           # Projeção e Simulação de Metas
        ├── EscolaDetailDrawer.tsx     # Ficha Detalhada da Unidade Escolar
        └── AnaliseEscolarView.tsx     # Visão Expandida de Análise por Escola
```

---

## 🛠️ Tecnologias Utilizadas

- **Framework Front-end:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Gráficos e Visualização:** [Recharts](https://recharts.org/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Exportação:** HTML2Canvas & jsPDF / Utilitários CSV
- **Hospedagem & Serverless:** [Vercel](https://vercel.com) (Vite SPA + Vercel Serverless Functions)

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- **Node.js**: v18.0.0 ou superior
- **npm** ou **bun**

### Passos:
1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/SEU_USUARIO/simed-pindamonhangaba.git
   cd simed-pindamonhangaba
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   ```

3. **Configurar as Variáveis de Ambiente:**
   Copie o arquivo de exemplo e ajuste se necessário:
   ```bash
   cp .env.example .env.local
   ```

4. **Iniciar o Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse no navegador: `http://localhost:3000`

5. **Validar Código e Compilação:**
   ```bash
   npm run lint
   npm run build
   ```

---

## 🌐 Publicação e Deploy na Vercel (Passo a Passo)

### Método 1: Integração Contínua via GitHub (Recomendado)

1. **Subir o projeto para o GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: configuracao inicial SIMED para deploy Vercel"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/simed-pindamonhangaba.git
   git push -u origin main
   ```

2. **Importar no Painel da Vercel:**
   - Acesse [Vercel Dashboard](https://vercel.com/dashboard) e clique em **"Add New..." > "Project"**.
   - Selecione o repositório `simed-pindamonhangaba` do GitHub.
   - O Vercel detectará automaticamente a configuração do **Vite**:
     - **Framework Preset:** `Vite`
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - Em **Environment Variables**, adicione as chaves listadas em `.env.example` (ex: `GEMINI_API_KEY`, se aplicável).
   - Clique em **Deploy**.

### Método 2: Deploy Direto via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

---

## 🏛️ Identificação Institucional

- **Órgão Responsável:** Prefeitura Municipal de Pindamonhangaba  
- **Secretaria:** Secretaria Municipal de Educação  
- **Grupo de Trabalho:** GT — Grupo de Trabalho de Indicadores e Equidade Educacional  
- **Sistema:** SIMED — Sistema de Monitoramento e Indicadores da Educação Municipal
