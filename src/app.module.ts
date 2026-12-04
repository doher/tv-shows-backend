import { Module } from "@nestjs/common";
import { FavoritesModule } from "./favorites/favorites.module.ts";
import { FeatureFlagsModule } from "./feature-flags/feature-flags.module.ts";
import { HealthController } from "./health.controller.ts";
import { ShowsModule } from "./shows/shows.module.ts";

@Module({
  imports: [ShowsModule, FavoritesModule, FeatureFlagsModule],
  controllers: [HealthController],
})
export class AppModule {}
