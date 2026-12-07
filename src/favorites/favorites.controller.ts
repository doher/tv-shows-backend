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
  async list(
    @Headers("authorization") authorization?: string,
  ): Promise<FavoritesList> {
    const email = await this.requireEmail(authorization);

    return this.favorites.list(email);
  }

  @Put(":id")
  async add(
    @Param("id") id: string,
    @Headers("authorization") authorization?: string,
  ): Promise<FavoriteUpdate> {
    const email = await this.requireEmail(authorization);
    const showId = parseFavoriteId(id);

    return this.favorites.add(email, showId);
  }

  @Delete(":id")
  async remove(
    @Param("id") id: string,
    @Headers("authorization") authorization?: string,
  ): Promise<RemoveFavoriteResult> {
    const email = await this.requireEmail(authorization);
    const showId = parseFavoriteId(id);

    return this.favorites.remove(email, showId);
  }

  private async requireEmail(
    authorization: string | undefined,
  ): Promise<string> {
    const token = parseBearerToken(authorization);
    const { email } = await this.auth.requireSession(token);

    return email;
  }
}
