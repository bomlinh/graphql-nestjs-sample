import { ArgsType, Field, Int } from "@nestjs/graphql";

@ArgsType()
export class ArticlesArgs {
  @Field(() => Int, { defaultValue: 20 })
  limit!: number;

  @Field(() => Int, { defaultValue: 0 })
  offset!: number;
}

