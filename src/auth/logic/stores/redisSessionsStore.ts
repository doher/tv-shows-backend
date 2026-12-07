import { createHash } from "node:crypto";
import { ServiceUnavailableException } from "@nestjs/common";
import type { Session } from "../../session.ts";
import { SessionsStore } from "./sessionsStore.ts";

const SESSION_IDLE_SECONDS = 30 * 24 * 60 * 60;
const REQUEST_TIMEOUT_MS = 5_000;

const sessionKey = (token: string): string => {
  const digest = createHash("sha256").update(token).digest("hex");

  return `tv-shows:session:${digest}`;
};

export class RedisSessionsStore extends SessionsStore {
  constructor(
    private readonly url: string | undefined,
    private readonly restToken: string | undefined,
  ) {
    super();
  }

  async findEmail(token: string): Promise<string | null> {
    // GETEX reads from the primary so a login or logout is visible immediately.
    const email = await this.command([
      "GETEX", sessionKey(token), "EX", SESSION_IDLE_SECONDS,
    ]);
    if (email === null || typeof email === "string") {
      return email;
    }

    throw new ServiceUnavailableException();
  }

  async setSession({ token, email }: Session): Promise<void> {
    const result = await this.command([
      "SET", sessionKey(token), email, "EX", SESSION_IDLE_SECONDS,
    ]);
    if (result !== "OK") {
      throw new ServiceUnavailableException();
    }
  }

  async removeSession(token: string): Promise<boolean> {
    const removed = await this.command(["DEL", sessionKey(token)]);
    if (removed !== 0 && removed !== 1) {
      throw new ServiceUnavailableException();
    }

    return removed === 1;
  }

  private async command(args: (string | number)[]): Promise<unknown> {
    if (!this.url || !this.restToken) {
      throw new ServiceUnavailableException("Session storage is not configured");
    }

    try {
      const response = await fetch(this.url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.restToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(args),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        redirect: "error",
      });

      if (response.ok) {
        const reply = await response.json();
        if (Object.hasOwn(reply, "result") && !Object.hasOwn(reply, "error")) {
          return reply.result;
        }
      }
    } catch {
      // Transport failures and invalid responses both leave session state unknown.
    }

    throw new ServiceUnavailableException();
  }
}
