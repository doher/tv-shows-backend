import { Injectable, UnauthorizedException } from "@nestjs/common";
import type { Session, Sessions } from "./session.ts";
import { logIn } from "./tasks/logIn.ts";
import { logOut } from "./tasks/logOut.ts";

@Injectable()
export class AuthService {
  private readonly sessions: Sessions = Object.create(null);

  logIn(email: string): Session {
    return logIn(email, this.sessions);
  }

  findEmail(token: string | null): string | null {
    return token === null ? null : this.sessions[token] ?? null;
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
