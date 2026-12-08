import { type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeroHeader } from '@/components/hero-header';
import { Icon, type IconName } from '@/components/icon';
import { useColors } from '@/lib/theme';
import { control, layout, radius, spacing } from '@/theme';
import { ThemedText } from './themed-text';

type HeaderProps = {
  title: string;
  action?: ReactNode;
  icon?: IconName;
  eyebrow?: string;
  eyebrowIcon?: IconName;
  leading?: ReactNode;
};

export function Header({ title, action, icon, eyebrow, eyebrowIcon, leading }: HeaderProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.canvas,
          paddingTop: insets.top + spacing.lg,
          paddingLeft: insets.left + layout.screenPadding,
          paddingRight: insets.right + layout.screenPadding,
        },
      ]}
    >
      <HeroHeader
        title={title}
        icon={icon}
        eyebrow={eyebrow}
        eyebrowIcon={eyebrowIcon}
        leading={leading}
        trailing={action}
      />
    </View>
  );
}

type HeaderActionProps = {
  label: string;
  onPress?: () => void;
  accessibilityLabel?: string;
  icon?: IconName;
};

export function HeaderAction({
  label,
  onPress,
  accessibilityLabel,
  icon,
}: HeaderActionProps) {
  const colors = useColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      hitSlop={spacing.xs}
      style={({ pressed }) => [
        styles.action,
        { backgroundColor: colors.primary },
        pressed && styles.pressed,
      ]}
    >
      {icon != null ? <Icon name={icon} size={16} tone="onPrimary" /> : null}
      <ThemedText variant="buttonSmall" tone="onPrimary">
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingBottom: spacing.md,
  },
  action: {
    minHeight: control.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderCurve: 'continuous',
  },
  pressed: {
    opacity: 0.8,
  },
});
