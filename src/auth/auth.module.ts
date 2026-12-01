import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.ts";
import { AuthService } from "./auth.service.ts";
import { SessionsStore } from "./logic/stores/sessionsStore.ts";

@Module({
  controllers: [AuthController],
  providers: [AuthService, SessionsStore],
  exports: [AuthService],
})
export class AuthModule {}
