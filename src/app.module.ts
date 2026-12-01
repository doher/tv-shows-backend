import { Module } from "@nestjs/common";
import { FavoritesModule } from "./favorites/favorites.module.ts";
import { HealthController } from "./health.controller.ts";
import { ShowsModule } from "./shows/shows.module.ts";

@Module({
  imports: [ShowsModule, FavoritesModule],
  controllers: [HealthController],
})
export class AppModule {}
