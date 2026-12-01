import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.ts";
import { FavoritesModule } from "../favorites/favorites.module.ts";
import { TvmazeModule } from "../tvmaze/tvmaze.module.ts";
import { ShowsController } from "./shows.controller.ts";
import { ShowsService } from "./shows.service.ts";

@Module({
  imports: [AuthModule, TvmazeModule, FavoritesModule],
  controllers: [ShowsController],
  providers: [ShowsService],
})
export class ShowsModule {}
