import { Image, StyleSheet, View } from 'react-native';

// Soft lavender→pink wallpaper behind a screen's content. Rendered as the
// first child of a screen's root view so it sits underneath everything else.
//
// The image's top edge is near `paper`, so it meets the solid native stack
// header without a visible seam. `stretch` shows the whole 2:3 source,
// squeezed slightly sideways, so none of the waves are cropped.
//
// Sizing: with absoluteFill alone the Image was laid out at the source's own
// aspect ratio (wider than the screen), so it looked zoomed in. A 100% size
// fixes that, but on a padded parent 100% means the padded-in content size,
// leaving bare strips at the right/bottom edges. So the Image fills an
// absoluteFill wrapper View instead, which has no padding of its own.
export function ScreenBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Image source={require('../../assets/wallpaper.jpg')} resizeMode="stretch" style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: '100%' },
});
