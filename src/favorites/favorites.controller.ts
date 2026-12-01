import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Put,
} from "@nestjs/common";
import { AuthService } from "../auth/auth.service.ts";
import { parseBearerToken } from "../auth/parse-bearer-token.ts";
import { isShowId } from "../shows/show.ts";
import type {
  FavoritesList,
  FavoriteUpdate,
  RemoveFavoriteResult,
} from "./favorite-results.ts";
import { FavoritesService } from "./favorites.service.ts";

const parseFavoriteId = (value: string): number => {
  const id = /^\d+$/u.test(value) ? Number(value) : Number.NaN;
  if (!isShowId(id)) {
    throw new BadRequestException({ error: "invalid_id" });
  }

  return id;
};

@Controller("favorites")
export class FavoritesController {
  constructor(
    private readonly favorites: FavoritesService,
    private readonly auth: AuthService,
  ) {}

  @Get()
  list(@Headers("authorization") authorization?: string): FavoritesList {
    const { email } = this.auth.requireSession(parseBearerToken(authorization));

    return this.favorites.list(email);
  }

  @Put(":id")
  add(
    @Param("id") id: string,
    @Headers("authorization") authorization?: string,
  ): Promise<FavoriteUpdate> {
    const { email } = this.auth.requireSession(parseBearerToken(authorization));

    return this.favorites.add(email, parseFavoriteId(id));
  }

  @Delete(":id")
  remove(
    @Param("id") id: string,
    @Headers("authorization") authorization?: string,
  ): RemoveFavoriteResult {
    const { email } = this.auth.requireSession(parseBearerToken(authorization));

    return this.favorites.remove(email, parseFavoriteId(id));
  }
}
