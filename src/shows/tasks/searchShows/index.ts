import { type Show, type ShowDetails, withFavoriteStatus } from "../../show.ts";
import { filterShowsByGenre } from "./filterShowsByGenre.ts";
import { paginateShows } from "./paginateShows.ts";

export type ShowSearch = {
  query: string;
  genre: string;
  page: number;
};

export type SearchPage = {
  shows: Show[];
  genres: string[];
  selectedGenre: string | null;
  page: number;
  pageCount: number;
  resultRange: { first: number; last: number; total: number };
};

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
