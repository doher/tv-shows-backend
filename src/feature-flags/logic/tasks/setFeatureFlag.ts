import type { FeatureFlagKey, FeatureFlags } from "../../featureFlags.ts";
import type { FeatureFlagsStore } from "../stores/featureFlagsStore.ts";

export const setFeatureFlag = (
  key: FeatureFlagKey,
  enabled: boolean,
  flags: Pick<FeatureFlagsStore, "set" | "list">,
): FeatureFlags => {
  flags.set(key, enabled);

  return flags.list();
};
