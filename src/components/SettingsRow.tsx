import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTokens } from '../theme/tokens';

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
        {
          backgroundColor: tokens.color.glass,
          borderColor: tokens.color.surface,
          borderRadius: tokens.radius.card,
          shadowColor: tokens.color.ink,
        },
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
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
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
