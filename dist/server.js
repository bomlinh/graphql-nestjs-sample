import "dotenv/config";
import { createServer } from "node:http";
import { createYoga } from "graphql-yoga";
import { schema } from "./schema.js";
import { prisma } from "./db.js";
const yoga = createYoga({
    schema,
    graphqlEndpoint: "/graphql",
    context: async () => ({ prisma })
});
const port = Number(process.env.PORT ?? 4000);
const server = createServer(yoga);
server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`GraphQL server running on http://localhost:${port}/graphql`);
});
