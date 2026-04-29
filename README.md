# graphql-be-sample

Sample GraphQL backend for an Articles list app.

## Run

1. Install deps:

```bash
npm i
```

2. Setup DB schema (creates table `articles`) and generate Prisma client:

```bash
npm run prisma:generate
npm run prisma:migrate
```

2. Start dev server:

```bash
npm run dev
```

Open: `http://localhost:4000/graphql` (Apollo Playground)

## Seed

```bash
npm run prisma:seed
```

## Example queries

```graphql
query ListArticles {
  articles(limit: 10, offset: 0) {
    id
    title
    author
    createdAt
  }
}
```

```graphql
query GetArticle {
  article(id: "a1") {
    id
    title
    content
    author
    createdAt
  }
}
```
