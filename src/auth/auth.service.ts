import { Injectable, UnauthorizedException } from "@nestjs/common";
import { SessionsStore } from "./logic/stores/sessionsStore.ts";
import { logIn } from "./logic/tasks/logIn.ts";
import { logOut } from "./logic/tasks/logOut.ts";
import type { Session } from "./session.ts";

@Injectable()
export class AuthService {
  constructor(private readonly sessions: SessionsStore) {}

  logIn(email: string): Session {
    return logIn(email, this.sessions);
  }

  findEmail(token: string | null): string | null {
    return token === null ? null : this.sessions.findEmail(token);
  }

  requireSession(token: string | null): Session {
    const email = this.findEmail(token);
    if (token === null || email === null) {
      throw new UnauthorizedException();
    }

    return { token, email };
  }

  logOut(token: string | null): void {
    const session = this.requireSession(token);
    logOut(session.token, this.sessions);
  }
}
