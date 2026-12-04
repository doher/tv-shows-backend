import { Module } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { TvmazeErrorFilter } from "./adapters/tvmaze/tvmaze-error.filter.ts";
import { TvmazeClient } from "./adapters/tvmaze/tvmaze.client.ts";
import { ShowCatalog } from "./showCatalog.ts";

@Module({
  providers: [
    { provide: ShowCatalog, useClass: TvmazeClient },
    { provide: APP_FILTER, useClass: TvmazeErrorFilter },
  ],
  exports: [ShowCatalog],
})
export class ShowCatalogModule {}
