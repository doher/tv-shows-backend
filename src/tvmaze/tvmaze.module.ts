import { Module } from "@nestjs/common";
import { TvmazeClient } from "./tvmaze.client.ts";

@Module({
  providers: [TvmazeClient],
  exports: [TvmazeClient],
})
export class TvmazeModule {}
