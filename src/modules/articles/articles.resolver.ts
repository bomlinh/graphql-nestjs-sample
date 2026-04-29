import { Args, Query, Resolver } from "@nestjs/graphql";
import { ArticlesService } from "./articles.service.js";
import { Article } from "./models/article.model.js";
import { ArticlesArgs } from "./dto/articles.args.js";

@Resolver(() => Article)
export class ArticlesResolver {
  constructor(private readonly articlesService: ArticlesService) {}

  @Query(() => [Article])
  articles(@Args() args: ArticlesArgs) {
    return this.articlesService.list(args.limit, args.offset);
  }

  @Query(() => Article, { nullable: true })
  article(@Args("id") id: string) {
    return this.articlesService.getById(id);
  }
}
