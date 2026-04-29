import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { join } from "node:path";
import { ArticlesModule } from "./modules/articles/articles.module.js";
import { PrismaModule } from "./modules/prisma/prisma.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    PrismaModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), "schema.gql"),
      sortSchema: true,
      // NOTE: Apollo Server v5 doesn't support GraphQL Playground.
      // Nest's Apollo types can hit ESM/CJS type mismatches with Apollo plugins in TS "NodeNext".
      // The default landing page will still be enabled in non-production without explicitly adding plugins.
      playground: false
    }),
    ArticlesModule
  ]
})
export class AppModule {}
