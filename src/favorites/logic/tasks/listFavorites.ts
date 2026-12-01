import { type ShowDetails, withFavoriteStatus } from "#show";
import type { FavoritesList } from "../../types.ts";

export type FavoriteListStore = {
  list(email: string): readonly ShowDetails[];
};

export const listFavorites = (
  email: string,
  favorites: FavoriteListStore,
): FavoritesList => ({
  shows: favorites
    .list(email)
    .map((show) => withFavoriteStatus(show, true))
    .sort((first, second) => first.id - second.id),
});
