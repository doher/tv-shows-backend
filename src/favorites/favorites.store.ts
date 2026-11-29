import { Injectable } from "@nestjs/common";
import type { ShowDetails } from "../shows/show.js";

@Injectable()
export class FavoritesStore {
  private readonly favorite: Record<number, ShowDetails> = {};

  list(): ShowDetails[] {
    return Object.values(this.favorite);
  }

  has(id: number): boolean {
    return Object.hasOwn(this.favorite, id);
  }

  add(show: ShowDetails): boolean {
    if (this.has(show.id)) {
      return false;
    }

    this.favorite[show.id] = show;
    return true;
  }

  remove(id: number): ShowDetails | null {
    if (!this.has(id)) {
      return null;
    }

    const removed = this.favorite[id];
    delete this.favorite[id];
    return removed;
  }
}
