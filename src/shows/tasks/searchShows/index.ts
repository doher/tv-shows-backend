import { type ShowDetails, withFavoriteStatus } from "../../show.js";
import { filterShowsByGenre } from "./filterShowsByGenre.js";
import { paginateShows } from "./paginateShows.js";

export type ShowSearch = {
  query: string;
  genre: string;
  page: number;
};

type SearchSource = {
  searchShows(query: string): Promise<readonly ShowDetails[]>;
};

type FavoriteLookup = {
  has(id: number): boolean;
};

export const searchShows = async (
  { query, genre, page }: ShowSearch,
  source: SearchSource,
  favorites: FavoriteLookup,
) => {
  const matches = await source.searchShows(query);
  const { genres, selectedGenre, shows } = filterShowsByGenre(matches, genre);
  const results = paginateShows(shows, page);

  return {
    genres,
    selectedGenre,
    ...results,
    shows: results.shows.map((show) =>
      withFavoriteStatus(show, favorites.has(show.id)),
    ),
  };
};
