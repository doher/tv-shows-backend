import type { ShowDetails } from "../../shows/show.ts";
import type { FavoriteUpdate } from "../favorite-results.ts";
import { type FavoriteListStore, listFavorites } from "./listFavorites.ts";

type AddFavoriteStore = FavoriteListStore & {
  has(email: string, id: number): boolean;
  add(email: string, show: ShowDetails): boolean;
};

type ShowSource = {
  findShow(id: number): Promise<ShowDetails>;
};

export const addFavorite = async (
  email: string,
  id: number,
  favorites: AddFavoriteStore,
  source: ShowSource,
): Promise<FavoriteUpdate> => {
  if (favorites.has(email, id)) {
    return { ...listFavorites(email, favorites), changed: false };
  }

  const show = await source.findShow(id);
  const changed = favorites.add(email, show);

  return { ...listFavorites(email, favorites), changed };
};
