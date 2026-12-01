import type { ShowDetails } from "#show";
import type { SearchPage } from "../../searchTypes.ts";

interface FilteredShows extends Pick<SearchPage, "genres" | "selectedGenre"> {
  shows: readonly ShowDetails[];
}

export const filterShowsByGenre = (
  matches: readonly ShowDetails[],
  requestedGenre: string,
): FilteredShows => {
  const genres = [...new Set(matches.flatMap((show) => show.genres))].sort();
  if (requestedGenre === "" || !genres.includes(requestedGenre)) {
    return { genres, selectedGenre: null, shows: matches };
  }

  return {
    genres,
    selectedGenre: requestedGenre,
    shows: matches.filter((show) => show.genres.includes(requestedGenre)),
  };
};
