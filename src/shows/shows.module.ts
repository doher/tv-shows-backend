import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.ts";
import { FavoritesModule } from "../favorites/favorites.module.ts";
import { ShowCatalogModule } from "../libs/showCatalog/showCatalog.module.ts";
import { ShowsController } from "./shows.controller.ts";
import { ShowsService } from "./shows.service.ts";

@Module({
  imports: [AuthModule, ShowCatalogModule, FavoritesModule],
  controllers: [ShowsController],
  providers: [ShowsService],
})
export class ShowsModule {}
