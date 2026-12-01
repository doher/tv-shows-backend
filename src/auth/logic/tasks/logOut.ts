import type { SessionsStore } from "../stores/sessionsStore.ts";

export const logOut = (
  token: string,
  sessions: Pick<SessionsStore, "removeSession">,
): void => {
  sessions.removeSession(token);
};
