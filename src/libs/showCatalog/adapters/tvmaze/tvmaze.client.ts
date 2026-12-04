import { Injectable } from "@nestjs/common";
import type { ShowDetails } from "#show";
import type { ShowCatalog } from "../../showCatalog.ts";
import { createResponseCache } from "./logic/createResponseCache.ts";
import { decodeSearchResults, decodeShowDetails } from "./logic/decodeShows.ts";
import { fetchTvmazeJson } from "./logic/fetchTvmazeJson.ts";

const DEFAULT_TVMAZE_URL = "https://api.tvmaze.com";

@Injectable()
export class TvmazeClient implements ShowCatalog {
  private readonly baseUrl = (
    process.env.TVMAZE_BASE_URL?.trim() || DEFAULT_TVMAZE_URL
  ).replace(/\/+$/, "");

  private readonly searches = createResponseCache<ShowDetails[]>();
  private readonly details = createResponseCache<ShowDetails>();

  searchShows(query: string): Promise<ShowDetails[]> {
    const params = new URLSearchParams({ q: query });
    const url = `${this.baseUrl}/search/shows?${params}`;

    return this.searches(url, async () => {
      const body = await fetchTvmazeJson(url);

      return decodeSearchResults(body);
    });
  }

  findShow(id: number): Promise<ShowDetails> {
    const url = `${this.baseUrl}/shows/${id}`;

    return this.details(url, async () => {
      const body = await fetchTvmazeJson(url, true);

      return decodeShowDetails(body, id);
    });
  }
}
