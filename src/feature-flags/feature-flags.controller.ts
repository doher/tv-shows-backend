import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
} from "@nestjs/common";
import { FeatureFlagsService } from "./feature-flags.service.ts";
import { type FeatureFlags, isFeatureFlagKey } from "./featureFlags.ts";

@Controller("feature-flags")
export class FeatureFlagsController {
  constructor(private readonly flags: FeatureFlagsService) {}

  @Get()
  list(): FeatureFlags {
    return this.flags.list();
  }

  @Get(":key")
  set(
    @Param("key") key: string,
    @Query("enabled") enabled: unknown,
  ): FeatureFlags {
    if (!isFeatureFlagKey(key)) {
      throw new NotFoundException({ error: "unknown_feature_flag" });
    }

    if (enabled !== "true" && enabled !== "false") {
      throw new BadRequestException({ error: "invalid_enabled" });
    }

    return this.flags.set(key, enabled === "true");
  }
}
