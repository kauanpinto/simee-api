# S.I.M.E.E.

![Express](https://img.shields.io/badge/Express-18181B?style=flat-square&logo=express)
![JavaScript](https://img.shields.io/badge/JavaScript-18181B?style=flat-square&logo=javascript)
![Firebase Admin](https://img.shields.io/badge/Firebase_Admin-18181B?style=flat-square&logo=firebase)
![Zod](https://img.shields.io/badge/Zod-18181B?style=flat-square&logo=zod)
![Biome](https://img.shields.io/badge/Biome-18181B?style=flat-square&logo=biome)

> API REST do **Sistema Inteligente de Monitoramento de Equipamentos Elétricos (S.I.M.E.E.)**.  
> Projeto acadêmico desenvolvido em equipe no **SENAI** (sem fins comerciais).

## Visão geral

O **S.I.M.E.E.** é uma solução baseada em Internet das Coisas (IoT) voltada ao monitoramento das condições ambientais e do consumo energético de equipamentos elétricos.

A partir de leituras de sensores de luminosidade, presença e corrente/energia em tempo real, a plataforma centraliza os dados e os disponibiliza para visualização em um painel interativo. O sistema permite acompanhar o estado de operação dos equipamentos, configurar parâmetros de monitoramento e estimar o consumo energético e o custo mensal, apoiando uma gestão mais eficiente da energia elétrica.

## Tecnologias

- **Node.js** (24.23.0) — Runtime.
- **Express** (5.3.0) — Framework.
- **JavaScript** — Linguagem.
- **Firebase Admin** (14.5.1) — Infraestrutura.
- **Zod** (4.6.7) - Validação.
- **Cors** (2.8.6) - Origens.
- **Helmet** (8.3.0) - Segurança.
- **Express Rate Limit** (8.7.5) - Limitação.
- **Biome** (2.6.10) - Padronização.

## Estrutura

```text
scripts/            # Script para popular o banco
src/
|- config/          # Configurações
|- features/        # Funcionalidades
   |- alerts/       # Alertas
   |- dashboard/    # Painel
   |- device/       # Dispositivos
   |- energy/       # Energia
   |- health/       # Saúde
   |- iot/          # Dispositivo físico
   |- pairing/      # Pareamento
   |- profile/      # Perfil do usúario
   |- push/         # Envio de alertas
|- libs/            # Infraestrutura
|- shared/          # Arquivos compartilhados
   |- middlewares/  # Interceptadores
   |- utils/        # Arquivos utilitários
|- app.js           # Configuração do app
|- main.js          # Execução do servidor
|- routes.js        # Centralização das rotas
```

## Como executar

> **Pré-requisitos**: Node.js >= 24.23.0 e projeto no Firebase com Realtime Database.

1. Clone o repositório:

```bash
git clone https://github.com/kauanpinto/simee-api.git
cd simee-api
```

2. Gere e salve como `service.account.json` na pasta secrets a chave privada da conta de serviço em: **Configurações do projeto** -> **Contas de serviço** -> **Gerar nova chave privada**.

3. Preencha as variáveis de ambiente:

```bash
cp .env.example .env
```

4. Instale as dependências e popule o banco:

```bash
npm ci
npm run seed
```

5. Suba a aplicação:

```bash
npm run dev
```

A API estará disponível em http://localhost:3000.

> A aplicação usa o prefixo `/v1` nos endpoints, menos na rota da saúde (health).

## Variáveis de ambiente

| **Variáveis** | **Descrição** |
|---|---|
| `NODE_ENV` | Modo da aplicação. |
| `PORT` | Porta do servidor. |
| `CORS_ORIGIN` | URL do frontend. |
| `GOOGLE_APPLICATION_CREDENTIALS` | Caminho do `service-account.json`. |
| `FIREBASE_DATABASE_URL` | URL do Realtime Database. |
| `TARIFF_FALLBACK_BRL_KWH` | Tarifa de energia. |
| `DASHBOARD_URL` | URL do painel do frontend. |
| `BENEFIT_FREE_KWH_MONTH` | Valor dos Kwh grátis. |

## Scripts

| **Comando** | **Descrição** |
|---|---|
| `npm run check` | Varredura do código. |
| `npm run dev` | Inicia em modo desenvolvimento. |
| `npm run seed:device` | Popula o banco. |
| `npm start` | Executa a aplicação em produção. |

## Autores

- **[Everson Miranda](https://github.com/eversonMI)**
- **[Kauan Fernando](https://github.com/kauanpinto)**
- **[Leonardo Felipe](https://github.com/LeonardoFelipe24)**
- **[Simon Henrique](https://github.com/SimHen90)**
