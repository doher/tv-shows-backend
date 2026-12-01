import { type ShowDetails, withFavoriteStatus } from "../../shows/show.ts";
import type { FavoritesList } from "../favorite-results.ts";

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
