import { BadRequestException, Controller, Get, Headers, Query } from "@nestjs/common";
import { AuthService } from "../auth/auth.service.ts";
import { parseBearerToken } from "../auth/parse-bearer-token.ts";
import { parseSearchQuery } from "./parse-search-query.ts";
import { ShowsService } from "./shows.service.ts";
import type { SearchPage } from "./tasks/searchShows/index.ts";

@Controller("shows")
export class ShowsController {
  constructor(
    private readonly shows: ShowsService,
    private readonly auth: AuthService,
  ) {}

  @Get()
  search(
    @Query() params: Record<string, unknown>,
    @Headers("authorization") authorization?: string,
  ): Promise<SearchPage> {
    const search = parseSearchQuery(params);
    if (search === null) {
      throw new BadRequestException({ error: "invalid_query" });
    }

    const email = this.auth.findEmail(parseBearerToken(authorization));

    return this.shows.search(search, email);
  }
}
