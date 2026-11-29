import { Injectable } from "@nestjs/common";
import { FavoritesStore } from "../favorites/favorites.store.js";
import { TvmazeClient } from "../tvmaze/tvmaze.client.js";
import { searchShows, type ShowSearch } from "./tasks/searchShows/index.js";

@Injectable()
export class ShowsService {
  constructor(
    private readonly tvmaze: TvmazeClient,
    private readonly favorites: FavoritesStore,
  ) {}

  search(search: ShowSearch) {
    return searchShows(search, this.tvmaze, this.favorites);
  }
}
