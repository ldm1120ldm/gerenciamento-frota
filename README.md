# Sistema de Gerenciamento para Mineracao

Monorepo inicial para um sistema de operacao de mineracao com foco em apontamento operacional offline, sincronizacao posterior, relatorios e dashboards.

## O que esta incluido

- `backend/`: API REST em Node.js + TypeScript + Express + Prisma
- `web/`: painel administrativo em React + Vite
- `mobile/`: app Android em Flutter com fluxo offline-first
- `docs/`: documentacao funcional e tecnica
- `docker-compose.yml`: Postgres para desenvolvimento

## Observacao importante

Este pacote e uma **base inicial funcional de projeto** para subir no GitHub e evoluir. Ele cobre a estrutura, entidades principais, exemplos de endpoints, sincronizacao basica e telas iniciais. Nao e um produto 100% finalizado de operacao industrial sem ajustes adicionais, homologacao e testes de campo.

## Estrutura

```text
mining-system/
  backend/
  web/
  mobile/
  docs/
  docker-compose.yml
```

## Requisitos

- Node.js 20+
- npm 10+
- Flutter 3.24+
- Docker Desktop
- Android Studio

## 1) Subir banco local

```bash
docker compose up -d
```

## 2) Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

API padrao: `http://localhost:3000`

## 3) Web

```bash
cd web
npm install
npm run dev
```

Painel padrao: `http://localhost:5173`

## 4) Mobile Flutter

```bash
cd mobile
flutter pub get
flutter run
```

## Funcionalidades iniciais

### Backend
- autenticacao JWT
- cadastro de usuarios
- cadastro de equipamentos
- cadastro de motivos de parada
- registro de eventos operacionais
- sincronizacao em lote de eventos do mobile
- KPI resumido de operacao

### Web
- login
- dashboard inicial
- listagem de equipamentos
- apontamento rapido de eventos
- visualizacao simples de KPIs

### Mobile
- login local
- selecao do equipamento
- botoes grandes para registrar eventos
- fila local offline
- sincronizacao manual
- historico local

## Eventos previstos

- LOGIN
- LOADING_START
- LOADING_END
- HAUL_TO_DUMP
- DUMP_START
- DUMP_END
- RETURN_TO_LOAD
- MAINTENANCE_STOP
- RESTROOM_STOP
- OTHER_STOP

## Proximos passos recomendados

- integrar GPS por equipamento
- consolidar ciclo completo por caminhao
- permissao por perfil
- dashboard com graficos reais
- exportacao PDF/CSV
- fila de sincronizacao com retry automatico
- auditoria de alteracoes
- suporte a multiplos turnos e frentes de lavra

## Licenciamento

Uso interno / base inicial.
