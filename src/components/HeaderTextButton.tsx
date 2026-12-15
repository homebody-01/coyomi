import { GlassView } from 'expo-glass-effect';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTokens } from '../theme/tokens';
import { USE_LIQUID_GLASS } from './liquidGlass';

interface HeaderTextButtonProps {
  label: string;
  onPress: () => void;
  bold?: boolean;
  disabled?: boolean;
  // `soft` is a neutral white pill (e.g. 今月) that sits beside the `pill`
  // record button without competing with its pink.
  variant?: 'plain' | 'pill' | 'soft';
  color?: string;
}

export function HeaderTextButton({ label, onPress, bold, disabled, variant = 'plain', color }: HeaderTextButtonProps) {
  const tokens = useTokens();
  const isPill = variant === 'pill';
  const isRounded = variant !== 'plain';
  // Plain buttons follow the mockup: the confirming (bold) action is pink,
  // the dismissing one (キャンセル) is blue.
  const defaultColor = isPill || bold ? tokens.color.terracotta : tokens.color.accent;
  // Rounded variants become Liquid Glass on iOS 26+; the record pill keeps a
  // faint pink tint so it still reads as the record action.
  const useGlass = isRounded && USE_LIQUID_GLASS;
  const fallbackBackground = isPill ? `${tokens.color.terracotta}1F` : variant === 'soft' ? tokens.color.glass : undefined;
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      hitSlop={12}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: isPill ? 6 : 0,
        paddingHorizontal: isRounded ? 14 : 8,
        paddingVertical: isRounded ? 6 : 4,
        borderRadius: isRounded ? tokens.radius.pill : 0,
        backgroundColor: useGlass ? undefined : fallbackBackground,
        opacity: disabled ? 0.4 : 1,
      }}
    >
      {useGlass && (
        <GlassView
          glassEffectStyle="regular"
          colorScheme="light"
          isInteractive
          tintColor={isPill ? `${tokens.color.terracotta}26` : undefined}
          style={[StyleSheet.absoluteFill, { borderRadius: tokens.radius.pill }]}
        />
      )}
      {/* Echoes the cycle ribbon symbol used on the calendar grid, so the
          record button reads as "the thing that draws that line" rather
          than a generic action button. */}
      {isPill && (
        <View style={{ width: 10, height: 2, borderRadius: 1, backgroundColor: tokens.color.terracotta }} />
      )}
      <Text
        style={{
          color: color ?? defaultColor,
          fontFamily: tokens.font.family,
          fontSize: isRounded ? 15 : 16,
          fontWeight: bold || isPill ? '600' : '400',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
