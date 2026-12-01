import { Injectable } from "@nestjs/common";
import type { Session } from "../../session.ts";

@Injectable()
export class SessionsStore {
  private readonly emailByToken: Record<string, string | undefined> =
    Object.create(null);

  findEmail(token: string): string | null {
    return this.emailByToken[token] ?? null;
  }

  setSession({ token, email }: Session): void {
    this.emailByToken[token] = email;
  }

  removeSession(token: string): void {
    delete this.emailByToken[token];
  }
}
