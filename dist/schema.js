import { createSchema } from "graphql-yoga";
export const schema = createSchema({
    typeDefs: /* GraphQL */ `
    """
    Article represents a blog/news post in the app.
    """
    type Article {
      id: ID!
      title: String!
      content: String!
      author: String
      createdAt: String!
    }

    type Query {
      """
      Get a list of articles using offset pagination.
      """
      articles(limit: Int = 20, offset: Int = 0): [Article!]!

      """
      Get one article by id.
      """
      article(id: ID!): Article
    }
  `,
    resolvers: {
        Query: {
            articles: async (_parent, args, ctx) => {
                const take = Math.max(0, Math.min(args.limit ?? 20, 100));
                const skip = Math.max(0, args.offset ?? 0);
                return ctx.prisma.article.findMany({
                    take,
                    skip,
                    orderBy: { createdAt: "desc" }
                });
            },
            article: async (_parent, args, ctx) => {
                return ctx.prisma.article.findUnique({ where: { id: args.id } });
            }
        }
    }
});
