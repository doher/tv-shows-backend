import type { ShowDetails } from "#show";

export abstract class ShowCatalog {
  abstract searchShows(query: string): Promise<readonly ShowDetails[]>;
  abstract findShow(id: number): Promise<ShowDetails>;
}
