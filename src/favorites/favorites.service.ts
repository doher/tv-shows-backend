import { Injectable } from "@nestjs/common";
import { TvmazeClient } from "../tvmaze/tvmaze.client.ts";
import { FavoritesStore } from "./logic/stores/favoritesStore.ts";
import { addFavorite } from "./logic/tasks/addFavorite.ts";
import { listFavorites } from "./logic/tasks/listFavorites.ts";
import { removeFavorite } from "./logic/tasks/removeFavorite.ts";
import type {
  FavoritesList,
  FavoriteUpdate,
  RemoveFavoriteResult,
} from "./types.ts";

@Injectable()
export class FavoritesService {
  constructor(
    private readonly favorites: FavoritesStore,
    private readonly tvmaze: TvmazeClient,
  ) {}

  has(email: string, id: number): boolean {
    return this.favorites.has(email, id);
  }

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
