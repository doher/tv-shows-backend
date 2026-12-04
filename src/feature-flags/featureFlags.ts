export const defaultFeatureFlags = Object.freeze({
  showCardsV2: false,
});

export type FeatureFlagKey = keyof typeof defaultFeatureFlags;
export type FeatureFlags = Readonly<Record<FeatureFlagKey, boolean>>;

export const isFeatureFlagKey = (key: string): key is FeatureFlagKey =>
  Object.hasOwn(defaultFeatureFlags, key);
