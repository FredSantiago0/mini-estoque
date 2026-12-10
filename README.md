# Mini Estoque

API REST para manter um cadastro de produtos e consultar a quantidade disponível de cada item. Cada registro reúne nome, preço e quantidade, com campos opcionais de descrição e status. Os dados ficam em um banco MySQL.

**Tecnologias** · TypeScript, NestJS, Prisma ORM e MySQL.

## Exemplo de cadastro

Para registrar 12 caixas organizadoras a R$ 24,90 cada, envie uma requisição `POST /produto` com este corpo JSON.

```json
{
  "nome": "Caixa organizadora",
  "preco": 24.90,
  "quantidade": 12
}
```

A API exige um nome único, preço positivo e quantidade inteira maior ou igual a zero.

| Ação | Método e rota |
|---|---|
| Cadastrar produto | `POST /produto` |
| Listar o estoque | `GET /produto` |
| Consultar por ID | `GET /produto/:id` |
| Atualizar cadastro | `PATCH /produto/:id` |
| Excluir produto | `DELETE /produto/:id` |

## Rodar localmente

Com um banco MySQL de desenvolvimento criado, configure `DATABASE_URL` em um arquivo `.env` na raiz. Use o formato `mysql://usuario:senha@localhost:3306/mini_estoque` com os dados do seu banco.

```sh
npm ci
npx prisma generate
npx prisma migrate deploy
npm run start:dev
```

Com a API em execução, consulte o estoque em `http://localhost:3000/produto`.
