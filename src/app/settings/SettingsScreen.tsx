import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { AppBannerAd } from '../../components/AppBannerAd';
import { ScreenBackground } from '../../components/ScreenBackground';
import { SettingsRow } from '../../components/SettingsRow';
import { useHeaderInset } from '../../navigation/headerInset';
import { useTabBarInset } from '../../navigation/tabBarInset';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useTokens } from '../../theme/tokens';
import type { SettingsStackParamList } from '../../types/navigation';

export default function SettingsScreen() {
  const tokens = useTokens();
  const navigation = useNavigation<NativeStackNavigationProp<SettingsStackParamList>>();
  const settings = useSettingsStore((state) => state.settings);
  const tabBarInset = useTabBarInset();
  const headerInset = useHeaderInset();

  return (
    <View style={[styles.container, { backgroundColor: tokens.color.paper, paddingTop: headerInset + 8 }]}>
      <ScreenBackground />
      <Text style={[styles.sectionLabel, { color: tokens.color.accentMutedStrong, fontFamily: tokens.font.family }]}>記録</Text>
      <SettingsRow
        label="周期の設定"
        icon="calendar-outline"
        value={`${settings.cycleLengthDays}日 / ${settings.periodLengthDays}日間`}
        onPress={() => navigation.navigate('CycleSettings')}
      />

      <Text style={[styles.sectionLabel, { color: tokens.color.accentMutedStrong, fontFamily: tokens.font.family }]}>表示</Text>
      <SettingsRow label="カレンダー設定" icon="calendar-clear-outline" onPress={() => navigation.navigate('CalendarSettings')} />

      <Text style={[styles.sectionLabel, { color: tokens.color.accentMutedStrong, fontFamily: tokens.font.family }]}>
        その他
      </Text>
      <SettingsRow label="アプリ情報" icon="information-circle-outline" onPress={() => navigation.navigate('About')} />

      {/* Kept clear of the native tab bar, which floats over screen content. */}
      <View style={[styles.bannerSlot, { paddingBottom: tabBarInset }]}>
        <AppBannerAd />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  sectionLabel: { fontSize: 13, fontWeight: '600', marginTop: 20, marginBottom: 8, marginLeft: 4 },
  bannerSlot: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', marginHorizontal: -16 },
});
