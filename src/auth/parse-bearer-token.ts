export const parseBearerToken = (
  authorization: string | undefined,
): string | null =>
  /^Bearer +([^\s]+)$/i.exec(authorization ?? "")?.[1] ?? null;
