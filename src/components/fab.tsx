import { Pressable, StyleSheet } from 'react-native';

import { useColors } from '@/lib/theme';
import { radius, spacing, withAlpha } from '@/theme';
import { Icon, type IconName } from './icon';

type FabProps = {
  accessibilityLabel: string;
  onPress?: () => void;
  icon?: IconName;
};

/** Primary create action, floating above the tab bar. */
export function Fab({ accessibilityLabel, onPress, icon = 'plus' }: FabProps) {
  const colors = useColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={spacing.xs}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.primary,
          borderColor: withAlpha(colors.onPrimary, 0.18),
          boxShadow: `0 4px 14px ${withAlpha(colors.primary, 0.28)}`,
        },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} size={24} tone="onPrimary" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.85,
  },
});
