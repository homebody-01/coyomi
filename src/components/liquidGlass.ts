import { isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';

// iOS 26+ draws real Liquid Glass. Older iOS (and the rare iOS 26 beta builds
// without the glass API) keep each component's translucent fallback styling.
export const USE_LIQUID_GLASS = isLiquidGlassAvailable() && isGlassEffectAPIAvailable();
