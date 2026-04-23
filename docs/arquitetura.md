# Arquitetura

## Visao geral
- Mobile Flutter opera offline com SQLite.
- Backend recebe lotes de eventos e persiste em PostgreSQL.
- Painel web consulta a API para dashboards e relatorios.

## Fluxo
1. Operador faz login no app.
2. Seleciona o equipamento.
3. Registra eventos com um toque.
4. O app salva localmente em SQLite.
5. Quando ha conexao, envia eventos para `/api/sync/events`.
6. Backend valida, grava e responde os UUIDs sincronizados.
7. Web exibe indicadores consolidados.

## Entidades principais
- User
- EquipmentType
- Equipment
- Shift
- StopReason
- OperationEvent

## Melhorias futuras
- integracao com balanca
- geolocalizacao
- apontamento automatico
- manutencao preditiva
