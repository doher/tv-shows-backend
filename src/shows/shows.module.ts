import { Module } from "@nestjs/common";
import { FavoritesModule } from "../favorites/favorites.module.js";
import { TvmazeModule } from "../tvmaze/tvmaze.module.js";
import { ShowsController } from "./shows.controller.js";
import { ShowsService } from "./shows.service.js";

@Module({
  imports: [TvmazeModule, FavoritesModule],
  controllers: [ShowsController],
  providers: [ShowsService],
})
export class ShowsModule {}
