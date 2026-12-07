import { BadRequestException, Controller, Get, Headers, Query } from "@nestjs/common";
import { AuthService } from "../auth/auth.service.ts";
import { parseBearerToken } from "../http/parseBearerToken.ts";
import { parseSearchQuery } from "./logic/parseSearchQuery.ts";
import type { SearchPage } from "./logic/searchTypes.ts";
import { ShowsService } from "./shows.service.ts";

@Controller("shows")
export class ShowsController {
  constructor(
    private readonly shows: ShowsService,
    private readonly auth: AuthService,
  ) {}

  @Get()
  async search(
    @Query() params: Record<string, unknown>,
    @Headers("authorization") authorization?: string,
  ): Promise<SearchPage> {
    const search = parseSearchQuery(params);
    if (search === null) {
      throw new BadRequestException({ error: "invalid_query" });
    }

    const email = await this.auth.findEmail(parseBearerToken(authorization));

    return this.shows.search(search, email);
  }
}
