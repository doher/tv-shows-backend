import { Injectable } from "@nestjs/common";
import {
  defaultFeatureFlags,
  type FeatureFlagKey,
  type FeatureFlags,
} from "../../featureFlags.ts";

@Injectable()
export class FeatureFlagsStore {
  private readonly values: Record<FeatureFlagKey, boolean> = {
    ...defaultFeatureFlags,
  };

  list(): FeatureFlags {
    return { ...this.values };
  }

  set(key: FeatureFlagKey, enabled: boolean): void {
    this.values[key] = enabled;
  }
}
