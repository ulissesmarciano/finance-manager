# Rascunho de requests da API

Este documento reúne exemplos para começar a montar a collection do Postman. Os endpoints e campos são uma proposta baseada nas telas e nos mocks atuais; ainda precisam ser confirmados ao implementar o backend.

O arquivo [`finance.ts`](../../src/data/finance.ts) é fonte de dados mockados do frontend, não o contrato definitivo do banco ou da API.

## Configuração no Postman

Crie uma variável `baseUrl`, por exemplo `http://localhost:3000`, e use `{{baseUrl}}/api/...` nas URLs.

Para endpoints protegidos, envie:

```http
Authorization: Bearer {{token}}
Content-Type: application/json
```

As rotas de cadastro e login não precisam do token.

## Autenticação

### `POST /api/auth/register`

```json
{
  "name": "Ana Silva",
  "email": "ana@example.com",
  "password": "Senha-forte-de-exemplo"
}
```

Não envie `confirmPassword`: ele serve apenas para validação no formulário. A senha deve ser armazenada com hash pelo backend, nunca em texto puro.

### `POST /api/auth/login`

```json
{
  "email": "ana@example.com",
  "password": "Senha-forte-de-exemplo"
}
```

### `POST /api/auth/logout`

Sem body. Se a autenticação usar sessões, o backend invalida a sessão; se usar token sem estado, a estratégia de logout precisa ser definida.

### `GET /api/auth/me`

Sem body. Retorna os dados da conta autenticada.

## Dashboard

### `GET /api/dashboard/summary?period=2026-08`

Sem body. A API pode retornar, em uma única resposta, totais do período, fluxo mensal, gastos por categoria e resumo das contas.

As transações recentes podem reutilizar `GET /api/transactions?limit=6`.

## Transações

### `GET /api/transactions`

Sem body. Filtros sugeridos na query string:

```text
?type=expense&nature=volatile&method=credit_card&from=2026-08-01&to=2026-08-31&limit=20
```

### `POST /api/transactions`

```json
{
  "date": "2026-08-24",
  "description": "Supermercado",
  "categoryId": "food",
  "type": "expense",
  "nature": "volatile",
  "status": "paid",
  "method": "credit_card",
  "amount": 312.4
}
```

O backend deve gerar `id` e associar a transação ao usuário autenticado; não envie `userId`.

### `GET /api/transactions/{id}` e `DELETE /api/transactions/{id}`

Sem body.

### `PATCH /api/transactions/{id}`

Envie somente os campos que serão alterados. Exemplo:

```json
{
  "status": "paid"
}
```

## Orçamentos

O mock atual não identifica o mês nem tem um identificador estável para cada orçamento. A proposta abaixo inclui `period` e usa `categoryId`; confirme esses campos ao definir o contrato.

### `GET /api/budgets?period=2026-08`

Sem body.

### `POST /api/budgets`

```json
{
  "categoryId": "food",
  "period": "2026-08",
  "limit": 1600
}
```

`spent` não é enviado: recomenda-se calculá-lo a partir das transações do usuário, categoria e período.

### `PATCH /api/budgets/{id}`

```json
{
  "limit": 1750
}
```

### `DELETE /api/budgets/{id}`

Sem body.

## Metas

### `GET /api/goals`

Sem body.

### `POST /api/goals`

```json
{
  "name": "Reserva de emergência",
  "targetAmount": 5000,
  "currentAmount": 1200,
  "targetDate": "2027-12-01"
}
```

Use `null` em `targetDate` quando não houver data. O backend gera o `id`.

### `PATCH /api/goals/{id}`

Envie somente os campos alterados. Exemplo:

```json
{
  "currentAmount": 1500
}
```

### `DELETE /api/goals/{id}`

Sem body.

## Contas e cartões

As telas atuais apenas exibem esses dados, então os endpoints iniciais podem ser somente:

- `GET /api/accounts`
- `GET /api/credit-cards`

Ambos sem body. Adicione requests de criação, edição ou exclusão quando essas ações existirem na interface.

## Preferências

### `GET /api/me/preferences`

Sem body.

### `PATCH /api/me/preferences`

Exemplo de atualização parcial:

```json
{
  "currency": "BRL",
  "language": "pt-BR",
  "weekStartsOn": "monday",
  "notifications": {
    "budgetAlertThresholdPercent": 80,
    "cardDueReminder": true,
    "weeklyEmailSummary": false
  }
}
```

Esses campos são uma proposta: a tela atual ainda não mantém nem salva esses valores.

## Assistente

### `POST /api/assistant/parse-transaction`

Endpoint opcional, caso o backend ofereça interpretação do texto:

```json
{
  "prompt": "Gastei R$ 120 no supermercado hoje no cartão de crédito"
}
```

A interpretação deve retornar uma sugestão para revisão. Só depois da confirmação do usuário ela deve ser enviada a `POST /api/transactions`.
