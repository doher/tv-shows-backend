import type { Sessions } from "../session.ts";

export const logOut = (token: string, sessions: Sessions): void => {
  delete sessions[token];
};
