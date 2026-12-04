import { Injectable } from "@nestjs/common";
import type { FeatureFlagKey, FeatureFlags } from "./featureFlags.ts";
import { FeatureFlagsStore } from "./logic/stores/featureFlagsStore.ts";
import { setFeatureFlag } from "./logic/tasks/setFeatureFlag.ts";

@Injectable()
export class FeatureFlagsService {
  constructor(private readonly flags: FeatureFlagsStore) {}

  list(): FeatureFlags {
    return this.flags.list();
  }

  set(key: FeatureFlagKey, enabled: boolean): FeatureFlags {
    return setFeatureFlag(key, enabled, this.flags);
  }
}
