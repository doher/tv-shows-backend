import type { Show } from "../../shows/show.js";
import { type FavoriteListStore, listFavorites } from "./listFavorites.js";

type RemoveFavoriteStore = FavoriteListStore & {
  remove(id: number): Show | null;
};

export const removeFavorite = (id: number, favorites: RemoveFavoriteStore) => {
  const removed = favorites.remove(id);
  return { ...listFavorites(favorites), changed: removed !== null, removed };
};
