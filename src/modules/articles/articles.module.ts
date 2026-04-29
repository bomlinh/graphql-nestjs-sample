import { Module } from "@nestjs/common";
import { ArticlesResolver } from "./articles.resolver.js";
import { ArticlesService } from "./articles.service.js";

@Module({
  providers: [ArticlesResolver, ArticlesService]
})
export class ArticlesModule {}

