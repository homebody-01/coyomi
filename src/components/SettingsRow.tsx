import { Ionicons } from '@expo/vector-icons';
import { GlassView } from 'expo-glass-effect';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTokens } from '../theme/tokens';
import { USE_LIQUID_GLASS } from './liquidGlass';

interface SettingsRowProps {
  label: string;
  value?: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
}

export function SettingsRow({ label, value, icon, onPress }: SettingsRowProps) {
  const tokens = useTokens();
  return (
    <Pressable
      style={[
        styles.row,
        { borderRadius: tokens.radius.card },
        // boxShadow (not shadow*) because the glass row has no background of
        // its own; boxShadow is drawn from the rounded box, not its content.
        // Half-transparent `paper` tint keeps the waves showing through.
        USE_LIQUID_GLASS && [styles.glassShadow, { backgroundColor: `${tokens.color.paper}80` }],
        !USE_LIQUID_GLASS && [
          styles.fallbackCard,
          { backgroundColor: tokens.color.glass, borderColor: tokens.color.surface, shadowColor: tokens.color.ink },
        ],
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      {/* Even `clear` glass reads as near-solid white over the pale wallpaper,
          so the glass layer is faded to let the waves show through. */}
      {USE_LIQUID_GLASS && (
        <GlassView
          glassEffectStyle="clear"
          colorScheme="light"
          style={[StyleSheet.absoluteFill, { borderRadius: tokens.radius.card, opacity: 0.2 }]}
        />
      )}
      <View style={styles.left}>
        {icon && <Ionicons name={icon} size={20} color={tokens.color.accent} />}
        <Text style={{ color: tokens.color.ink, fontFamily: tokens.font.family, fontSize: 15 }}>{label}</Text>
      </View>
      <View style={styles.right}>
        {value !== undefined && (
          <Text style={{ color: tokens.color.ink, opacity: 0.6, fontFamily: tokens.font.family, fontSize: 15 }}>
            {value}
          </Text>
        )}
        {onPress && <Ionicons name="chevron-forward" size={16} color={`${tokens.color.ink}66`} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  fallbackCard: {
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  glassShadow: {
    boxShadow: '0px 4px 12px rgba(90, 115, 163, 0.18)',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
