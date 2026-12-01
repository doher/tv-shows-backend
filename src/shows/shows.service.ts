import { Injectable } from "@nestjs/common";
import { FavoritesService } from "../favorites/favorites.service.ts";
import { TvmazeClient } from "../tvmaze/tvmaze.client.ts";
import type { SearchPage, ShowSearch } from "./logic/searchTypes.ts";
import { searchShows } from "./logic/tasks/searchShows/searchShows.ts";

@Injectable()
export class ShowsService {
  constructor(
    private readonly tvmaze: TvmazeClient,
    private readonly favorites: FavoritesService,
  ) {}

  search(search: ShowSearch, email: string | null): Promise<SearchPage> {
    return searchShows(search, email, this.tvmaze, this.favorites);
  }
}
