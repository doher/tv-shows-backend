import type { Show } from "../shows/show.ts";

export type FavoritesList = {
  shows: Show[];
};

export type FavoriteUpdate = FavoritesList & {
  changed: boolean;
};

export type RemoveFavoriteResult = FavoriteUpdate & {
  removed: Show | null;
};
