import { Injectable } from "@nestjs/common";
import { TvmazeClient } from "../tvmaze/tvmaze.client.ts";
import type {
  FavoritesList,
  FavoriteUpdate,
  RemoveFavoriteResult,
} from "./favorite-results.ts";
import { FavoritesStore } from "./favorites.store.ts";
import { addFavorite } from "./tasks/addFavorite.ts";
import { listFavorites } from "./tasks/listFavorites.ts";
import { removeFavorite } from "./tasks/removeFavorite.ts";

@Injectable()
export class FavoritesService {
  constructor(
    private readonly favorites: FavoritesStore,
    private readonly tvmaze: TvmazeClient,
  ) {}

  list(email: string): FavoritesList {
    return listFavorites(email, this.favorites);
  }

  add(email: string, id: number): Promise<FavoriteUpdate> {
    return addFavorite(email, id, this.favorites, this.tvmaze);
  }

  remove(email: string, id: number): RemoveFavoriteResult {
    return removeFavorite(email, id, this.favorites);
  }
}
