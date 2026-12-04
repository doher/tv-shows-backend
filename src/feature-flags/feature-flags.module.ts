import { Module } from "@nestjs/common";
import { FeatureFlagsController } from "./feature-flags.controller.ts";
import { FeatureFlagsService } from "./feature-flags.service.ts";
import { FeatureFlagsStore } from "./logic/stores/featureFlagsStore.ts";

@Module({
  controllers: [FeatureFlagsController],
  providers: [FeatureFlagsService, FeatureFlagsStore],
})
export class FeatureFlagsModule {}
