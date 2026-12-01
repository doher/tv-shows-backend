export type Session = {
  token: string;
  email: string;
};

export type Sessions = Record<string, string | undefined>;
