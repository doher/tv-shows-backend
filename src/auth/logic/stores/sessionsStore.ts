import type { Session } from "../../session.ts";

export abstract class SessionsStore {
  abstract findEmail(token: string): Promise<string | null>;
  abstract setSession(session: Session): Promise<void>;
  abstract removeSession(token: string): Promise<boolean>;
}

export class MemorySessionsStore extends SessionsStore {
  private readonly emailByToken = new Map<string, string>();

  async findEmail(token: string): Promise<string | null> {
    return this.emailByToken.get(token) ?? null;
  }

  async setSession({ token, email }: Session): Promise<void> {
    this.emailByToken.set(token, email);
  }

  async removeSession(token: string): Promise<boolean> {
    return this.emailByToken.delete(token);
  }
}
