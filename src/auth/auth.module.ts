import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.ts";
import { AuthService } from "./auth.service.ts";
import { RedisSessionsStore } from "./logic/stores/redisSessionsStore.ts";
import {
  MemorySessionsStore,
  SessionsStore,
} from "./logic/stores/sessionsStore.ts";

const createSessionsStore = (): SessionsStore => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url || restToken) {
    return new RedisSessionsStore(url, restToken);
  }

  const { KV_REST_API_URL, KV_REST_API_TOKEN, VERCEL } = process.env;
  if (KV_REST_API_URL || KV_REST_API_TOKEN || VERCEL === "1") {
    return new RedisSessionsStore(KV_REST_API_URL, KV_REST_API_TOKEN);
  }

  return new MemorySessionsStore();
};

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    { provide: SessionsStore, useFactory: createSessionsStore },
  ],
  exports: [AuthService],
})
export class AuthModule {}
