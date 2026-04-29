var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver } from "@nestjs/apollo";
import { join } from "node:path";
import { ArticlesModule } from "./modules/articles/articles.module.js";
import { PrismaModule } from "./modules/prisma/prisma.module.js";
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({
                isGlobal: true
            }),
            PrismaModule,
            GraphQLModule.forRoot({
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
], AppModule);
export { AppModule };
