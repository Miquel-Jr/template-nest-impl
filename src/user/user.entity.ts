// src/user/user.entity.ts
import { Field, Int, ObjectType } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";

@ObjectType()
export class User {
  @ApiProperty({ example: 1 })
  @Field(() => Int)
  id!: number;

  @ApiProperty({ example: "Miguel" })
  @Field()
  name!: string;

  @ApiProperty({ example: "milanca221@gmail.com" })
  @Field()
  email!: string;
}
