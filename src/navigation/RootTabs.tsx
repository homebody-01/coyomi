// Native UITabBarController-backed tabs, so iOS 26+ renders the system
// Liquid Glass tab bar (and earlier iOS versions the standard translucent
// one). Still marked unstable upstream — revisit the import path when
// upgrading @react-navigation/bottom-tabs.
import { createNativeBottomTabNavigator, type NativeBottomTabIcon } from '@react-navigation/bottom-tabs/unstable';
import type { ImageSourcePropType } from 'react-native';

import { CalendarStack } from './CalendarStack';
import { SettingsStack } from './SettingsStack';
import { useTokens } from '../theme/tokens';
import type { RootTabParamList } from '../types/navigation';

const Tab = createNativeBottomTabNavigator<RootTabParamList>();

// The original tab icons, pre-colored and pre-sized (@1x/@2x/@3x of the
// 256px sources) — the native tab bar draws images at their point size, and
// on iOS 26 it ignores the inactive tint for template icons, so each state
// ships its own colored PNG (accent / accentMuted) with tinting turned off.
function tabIcon(active: ImageSourcePropType, inactive: ImageSourcePropType) {
  return ({ focused }: { focused: boolean }): NativeBottomTabIcon => ({
    type: 'image',
    source: focused ? active : inactive,
    tinted: false,
  });
}

export function RootTabs() {
  const tokens = useTokens();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tokens.color.accent,
        // Typed as Android-only, but react-navigation also feeds it into the
        // iOS tab bar item's normal-state appearance (colors the label).
        tabBarInactiveTintColor: tokens.color.accentMuted,
      }}
    >
      <Tab.Screen
        name="Calendar"
        component={CalendarStack}
        options={{
          title: 'カレンダー',
          tabBarIcon: tabIcon(
            require('../../assets/tab-calendar-active.png'),
            require('../../assets/tab-calendar-inactive.png'),
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStack}
        options={{
          title: '設定',
          tabBarIcon: tabIcon(
            require('../../assets/tab-settings-active.png'),
            require('../../assets/tab-settings-inactive.png'),
          ),
        }}
      />
    </Tab.Navigator>
  );
}
