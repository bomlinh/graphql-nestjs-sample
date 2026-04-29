var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Args, Query, Resolver } from "@nestjs/graphql";
import { ArticlesService } from "./articles.service.js";
import { Article } from "./models/article.model.js";
import { ArticlesArgs } from "./dto/articles.args.js";
let ArticlesResolver = class ArticlesResolver {
    articlesService;
    constructor(articlesService) {
        this.articlesService = articlesService;
    }
    articles(args) {
        return this.articlesService.list(args.limit, args.offset);
    }
    article(id) {
        return this.articlesService.getById(id);
    }
};
__decorate([
    Query(() => [Article]),
    __param(0, Args()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ArticlesArgs]),
    __metadata("design:returntype", void 0)
], ArticlesResolver.prototype, "articles", null);
__decorate([
    Query(() => Article, { nullable: true }),
    __param(0, Args("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ArticlesResolver.prototype, "article", null);
ArticlesResolver = __decorate([
    Resolver(() => Article),
    __metadata("design:paramtypes", [ArticlesService])
], ArticlesResolver);
export { ArticlesResolver };
