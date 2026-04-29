export type Article = {
  id: string;
  title: string;
  content: string;
  author?: string | null;
  createdAt: string; // ISO string
};

// In-memory seed data for demo purposes.
export const ARTICLES: Article[] = [
  {
    id: "a1",
    title: "Getting started with GraphQL",
    content:
      "GraphQL lets clients request exactly the data they need. This article introduces the core concepts.",
    author: "Admin",
    createdAt: "2026-04-01T09:00:00.000Z"
  },
  {
    id: "a2",
    title: "Pagination patterns",
    content:
      "Offset pagination is easy to demo; cursor pagination scales better in production. This article shows both.",
    author: "Admin",
    createdAt: "2026-04-10T09:00:00.000Z"
  },
  {
    id: "a3",
    title: "Designing a GraphQL schema",
    content:
      "Good schemas are stable, explicit, and client-friendly. Learn naming, nullability, and field evolution.",
    author: "Editor",
    createdAt: "2026-04-20T09:00:00.000Z"
  }
];

