import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.ts";
import { TvmazeModule } from "../tvmaze/tvmaze.module.ts";
import { FavoritesController } from "./favorites.controller.ts";
import { FavoritesService } from "./favorites.service.ts";
import { FavoritesStore } from "./favorites.store.ts";

@Module({
  imports: [AuthModule, TvmazeModule],
  controllers: [FavoritesController],
  providers: [FavoritesService, FavoritesStore],
  exports: [FavoritesStore],
})
export class FavoritesModule {}
