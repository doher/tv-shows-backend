import { Injectable } from "@nestjs/common";
import { FavoritesStore } from "../favorites/favorites.store.ts";
import { TvmazeClient } from "../tvmaze/tvmaze.client.ts";
import {
  type SearchPage,
  searchShows,
  type ShowSearch,
} from "./tasks/searchShows/index.ts";

@Injectable()
export class ShowsService {
  constructor(
    private readonly tvmaze: TvmazeClient,
    private readonly favorites: FavoritesStore,
  ) {}

  search(search: ShowSearch, email: string | null): Promise<SearchPage> {
    return searchShows(search, email, this.tvmaze, this.favorites);
  }
}
