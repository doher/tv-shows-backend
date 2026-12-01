import { randomUUID } from "node:crypto";
import type { Session, Sessions } from "../session.ts";

export const logIn = (email: string, sessions: Sessions): Session => {
  const token = randomUUID();
  const canonicalEmail = email.toLowerCase();
  sessions[token] = canonicalEmail;

  return { token, email: canonicalEmail };
};
