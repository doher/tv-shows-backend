import { Injectable } from "@nestjs/common";
import type { ShowDetails } from "../shows/show.ts";

type UserFavorites = Record<number, ShowDetails>;

@Injectable()
export class FavoritesStore {
  private readonly favoritesByEmail: Record<string, UserFavorites> =
    Object.create(null);

  list(email: string): ShowDetails[] {
    return Object.values(this.favoritesByEmail[email] ?? {});
  }

  has(email: string, id: number): boolean {
    return this.favoritesByEmail[email]?.[id] !== undefined;
  }

  add(email: string, show: ShowDetails): boolean {
    if (this.has(email, show.id)) {
      return false;
    }

    const favorites = (this.favoritesByEmail[email] ??= {});
    favorites[show.id] = show;

    return true;
  }

  remove(email: string, id: number): ShowDetails | null {
    const favorites = this.favoritesByEmail[email];
    const removed = favorites?.[id];
    if (removed === undefined) {
      return null;
    }

    delete favorites[id];

    return removed;
  }
}
