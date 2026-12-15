import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Height of the classic (iOS 18 and earlier) UITabBar above the bottom safe area.
const NATIVE_TAB_BAR_HEIGHT = 49;

// iOS 26's floating Liquid Glass tab bar sits ~83pt above the screen's bottom
// edge on every iPhone. On home-indicator phones that equals inset (34) + 49,
// but on home-button phones (iPhone SE, inset 0) the bar still floats this
// high, so `0 + 49` would leave content underneath it.
const FLOATING_TAB_BAR_SPACE = 83;

const HAS_FLOATING_TAB_BAR = Platform.OS === 'ios' && parseInt(String(Platform.Version), 10) >= 26;

/**
 * Bottom space a tab screen must leave free so its own content stays above
 * the native tab bar. The native tab bar overlays screen content, and the
 * safe area reported to screens inside the nested native stacks does not
 * include the bar itself — only the home indicator — so it's added here.
 */
export function useTabBarInset(): number {
  const insets = useSafeAreaInsets();
  const classic = insets.bottom + NATIVE_TAB_BAR_HEIGHT;
  return HAS_FLOATING_TAB_BAR ? Math.max(classic, FLOATING_TAB_BAR_SPACE) : classic;
}
