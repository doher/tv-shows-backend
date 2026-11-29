import { type ShowDetails, withFavoriteStatus } from "../../shows/show.js";

export type FavoriteListStore = {
  list(): readonly ShowDetails[];
};

export const listFavorites = (favorites: FavoriteListStore) => ({
  shows: favorites
    .list()
    .map((show) => withFavoriteStatus(show, true))
    .sort((first, second) => first.id - second.id),
});
