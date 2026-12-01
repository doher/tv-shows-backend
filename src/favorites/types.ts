import type { Show } from "#show";

export type FavoritesList = {
  shows: Show[];
};

export type FavoriteUpdate = FavoritesList & {
  changed: boolean;
};

export type RemoveFavoriteResult = FavoriteUpdate & {
  removed: Show | null;
};
