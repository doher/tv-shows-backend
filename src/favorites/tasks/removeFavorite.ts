import { type ShowDetails, withFavoriteStatus } from "../../shows/show.ts";
import type { RemoveFavoriteResult } from "../favorite-results.ts";
import { type FavoriteListStore, listFavorites } from "./listFavorites.ts";

type RemoveFavoriteStore = FavoriteListStore & {
  remove(email: string, id: number): ShowDetails | null;
};

export const removeFavorite = (
  email: string,
  id: number,
  favorites: RemoveFavoriteStore,
): RemoveFavoriteResult => {
  const removed = favorites.remove(email, id);

  return {
    ...listFavorites(email, favorites),
    changed: removed !== null,
    removed: removed === null ? null : withFavoriteStatus(removed, false),
  };
};
