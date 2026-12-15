import { useSafeAreaInsets } from 'react-native-safe-area-context';

// iOS's standard (non-large-title) navigation bar height.
const NAV_BAR_HEIGHT = 44;

// The settings stack's header is transparent so each screen's wallpaper runs
// behind it. That header no longer pushes content down, so non-scrolling
// screens add this as top padding to start below it.
export function useHeaderInset(): number {
  const insets = useSafeAreaInsets();
  return insets.top + NAV_BAR_HEIGHT;
}
