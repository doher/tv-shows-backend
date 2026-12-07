import { Injectable, UnauthorizedException } from "@nestjs/common";
import { SessionsStore } from "./logic/stores/sessionsStore.ts";
import { logIn } from "./logic/tasks/logIn.ts";
import { logOut } from "./logic/tasks/logOut.ts";
import type { Session } from "./session.ts";

@Injectable()
export class AuthService {
  constructor(private readonly sessions: SessionsStore) {}

  logIn(email: string): Promise<Session> {
    return logIn(email, this.sessions);
  }

  async findEmail(token: string | null): Promise<string | null> {
    return token === null ? null : this.sessions.findEmail(token);
  }

  async requireSession(token: string | null): Promise<Session> {
    const email = await this.findEmail(token);
    if (token === null || email === null) {
      throw new UnauthorizedException();
    }

    return { token, email };
  }

  async logOut(token: string | null): Promise<void> {
    const removed = token !== null && (await logOut(token, this.sessions));
    if (!removed) {
      throw new UnauthorizedException();
    }
  }
}
