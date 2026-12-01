import { type ShowDetails, withFavoriteStatus } from "#show";
import type { SearchPage, ShowSearch } from "../../searchTypes.ts";
import { filterShowsByGenre } from "./filterShowsByGenre.ts";
import { paginateShows } from "./paginateShows.ts";

type SearchSource = {
  searchShows(query: string): Promise<readonly ShowDetails[]>;
};

type FavoriteLookup = {
  has(email: string, id: number): boolean;
};

export const searchShows = async (
  { query, genre, page }: ShowSearch,
  email: string | null,
  source: SearchSource,
  favorites: FavoriteLookup,
): Promise<SearchPage> => {
  const matches = await source.searchShows(query);
  const { genres, selectedGenre, shows } = filterShowsByGenre(matches, genre);
  const results = paginateShows(shows, page);

  return {
    genres,
    selectedGenre,
    ...results,
    shows: results.shows.map((show) => {
      const isFavorite = email !== null && favorites.has(email, show.id);

      return withFavoriteStatus(show, isFavorite);
    }),
  };
};
