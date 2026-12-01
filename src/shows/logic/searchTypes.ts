import type { Show } from "#show";

export interface ShowSearch {
  query: string;
  genre: string;
  page: number;
}

export interface SearchPage {
  shows: Show[];
  genres: string[];
  selectedGenre: string | null;
  page: number;
  pageCount: number;
  resultRange: { first: number; last: number; total: number };
}
