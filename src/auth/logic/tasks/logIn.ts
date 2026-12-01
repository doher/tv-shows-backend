import { randomUUID } from "node:crypto";
import type { Session } from "../../session.ts";
import type { SessionsStore } from "../stores/sessionsStore.ts";

export const logIn = (
  email: string,
  sessions: Pick<SessionsStore, "setSession">,
): Session => {
  const session = { token: randomUUID(), email: email.toLowerCase() };
  sessions.setSession(session);

  return session;
};
