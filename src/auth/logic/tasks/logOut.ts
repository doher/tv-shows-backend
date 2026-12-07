import type { SessionsStore } from "../stores/sessionsStore.ts";

export const logOut = (
  token: string,
  sessions: Pick<SessionsStore, "removeSession">,
): Promise<boolean> => {
  return sessions.removeSession(token);
};
