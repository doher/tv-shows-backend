import { Injectable } from "@nestjs/common";
import { FavoritesService } from "../favorites/favorites.service.ts";
import { ShowCatalog } from "../libs/showCatalog/showCatalog.ts";
import type { SearchPage, ShowSearch } from "./logic/searchTypes.ts";
import { searchShows } from "./logic/tasks/searchShows/searchShows.ts";

@Injectable()
export class ShowsService {
  constructor(
    private readonly catalog: ShowCatalog,
    private readonly favorites: FavoritesService,
  ) {}

  search(search: ShowSearch, email: string | null): Promise<SearchPage> {
    return searchShows(search, email, this.catalog, this.favorites);
  }
}
