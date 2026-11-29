export type Show = {
  id: number;
  name: string;
  url: string;
  genres: string[];
  premiered: string | null;
  image: { medium: string } | null;
  rating: { average: number | null };
  isFavorite: boolean;
};

export type ShowDetails = Omit<Show, "isFavorite">;

export const withFavoriteStatus = (
  show: ShowDetails,
  isFavorite: boolean,
): Show => ({ ...show, isFavorite });

const MIN_SHOW_ID = 1;

export const isShowId = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= MIN_SHOW_ID;
