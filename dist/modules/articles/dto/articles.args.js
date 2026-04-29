var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ArgsType, Field, Int } from "@nestjs/graphql";
let ArticlesArgs = class ArticlesArgs {
    limit;
    offset;
};
__decorate([
    Field(() => Int, { defaultValue: 20 }),
    __metadata("design:type", Number)
], ArticlesArgs.prototype, "limit", void 0);
__decorate([
    Field(() => Int, { defaultValue: 0 }),
    __metadata("design:type", Number)
], ArticlesArgs.prototype, "offset", void 0);
ArticlesArgs = __decorate([
    ArgsType()
], ArticlesArgs);
export { ArticlesArgs };
