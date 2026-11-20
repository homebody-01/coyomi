import { Image, StyleSheet } from 'react-native';

// Soft lavender→pink wallpaper behind a screen's content. Rendered as the
// first child of a screen's root view so it sits underneath everything else.
//
// The image's top edge is near `paper`, so it meets the solid native stack
// header without a visible seam. `cover` crops the 1179×2556 source to fit
// smaller iPhones rather than stretching it.
export function ScreenBackground() {
  return (
    <Image
      source={require('../../assets/wallpaper.jpg')}
      resizeMode="cover"
      style={StyleSheet.absoluteFill}
    />
  );
}
