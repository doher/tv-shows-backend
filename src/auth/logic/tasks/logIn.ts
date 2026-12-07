import { randomUUID } from "node:crypto";
import type { Session } from "../../session.ts";
import type { SessionsStore } from "../stores/sessionsStore.ts";

export const logIn = async (
  email: string,
  sessions: Pick<SessionsStore, "setSession">,
): Promise<Session> => {
  const session = { token: randomUUID(), email: email.toLowerCase() };
  await sessions.setSession(session);

  return session;
};
