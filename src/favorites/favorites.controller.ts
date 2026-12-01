import { isShowId } from "#show";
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
import { parseBearerToken } from "../http/parseBearerToken.ts";
import { FavoritesService } from "./favorites.service.ts";
import type {
  FavoritesList,
  FavoriteUpdate,
  RemoveFavoriteResult,
} from "./types.ts";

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
    const email = this.requireEmail(authorization);

    return this.favorites.list(email);
  }

  @Put(":id")
  add(
    @Param("id") id: string,
    @Headers("authorization") authorization?: string,
  ): Promise<FavoriteUpdate> {
    const email = this.requireEmail(authorization);
    const showId = parseFavoriteId(id);

    return this.favorites.add(email, showId);
  }

  @Delete(":id")
  remove(
    @Param("id") id: string,
    @Headers("authorization") authorization?: string,
  ): RemoveFavoriteResult {
    const email = this.requireEmail(authorization);
    const showId = parseFavoriteId(id);

    return this.favorites.remove(email, showId);
  }

  private requireEmail(authorization: string | undefined): string {
    const token = parseBearerToken(authorization);

    return this.auth.requireSession(token).email;
  }
}
