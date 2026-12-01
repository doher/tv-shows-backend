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
  logIn(@Body("email") value: unknown): Session {
    return this.auth.logIn(parseEmail(value));
  }

  @Get("me")
  currentUser(
    @Headers("authorization") authorization?: string,
  ): { email: string } {
    const { email } = this.auth.requireSession(parseBearerToken(authorization));

    return { email };
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  logOut(@Headers("authorization") authorization?: string): { ok: true } {
    this.auth.logOut(parseBearerToken(authorization));

    return { ok: true };
  }
}
