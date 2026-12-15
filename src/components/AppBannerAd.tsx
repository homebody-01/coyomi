import { View } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

// AdMob rejects accounts that serve real ad units to a development build's
// invalid traffic, so dev builds always request Google's test creative
// instead of the production unit.
const PRODUCTION_BANNER_UNIT_ID = 'ca-app-pub-5700201963761626/2271691068';
const BANNER_UNIT_ID = __DEV__ ? TestIds.BANNER : PRODUCTION_BANNER_UNIT_ID;

// Gap between the banner and the floating native tab bar below it, so the
// ad doesn't sit flush against navigation — AdMob's policy against ads
// placed right next to tap targets.
const GAP_ABOVE_TAB_BAR = 12;

export function AppBannerAd() {
  return (
    <View style={{ marginBottom: GAP_ABOVE_TAB_BAR }}>
      <BannerAd
        unitId={BANNER_UNIT_ID}
        size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
}
