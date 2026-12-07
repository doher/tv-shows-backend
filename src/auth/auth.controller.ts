import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
} from "@nestjs/common";
import { parseBearerToken } from "../http/parseBearerToken.ts";
import { AuthService } from "./auth.service.ts";
import type { Session } from "./session.ts";

const parseEmail = (value: unknown): string => {
  const email = typeof value === "string" ? value.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) {
    throw new BadRequestException({ error: "invalid_email" });
  }

  return email;
};

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
  logIn(@Body("email") value: unknown): Promise<Session> {
    return this.auth.logIn(parseEmail(value));
  }

  @Get("me")
  async currentUser(
    @Headers("authorization") authorization?: string,
  ): Promise<{ email: string }> {
    const token = parseBearerToken(authorization);
    const { email } = await this.auth.requireSession(token);

    return { email };
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  async logOut(
    @Headers("authorization") authorization?: string,
  ): Promise<{ ok: true }> {
    await this.auth.logOut(parseBearerToken(authorization));

    return { ok: true };
  }
}
