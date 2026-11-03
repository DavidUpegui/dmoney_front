import { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { useColors } from '@/lib/theme';
import { radius, spacing } from '@/theme';

type HeroHeaderProps = {
  title: string;
  icon?: IconName;
  eyebrow?: string;
  subtitle?: string;
  trailing?: ReactNode;
};

/**
 * Editorial header shared by normal screens and form sheets: icon tile,
 * optional eyebrow, large display title, optional subtitle and a trailing
 * action.
 */
export function HeroHeader({ title, icon, eyebrow, subtitle, trailing }: HeroHeaderProps) {
  const colors = useColors();

  return (
    <View style={styles.row}>
      {icon != null ? (
        <View style={[styles.iconTile, { backgroundColor: colors.primarySurface }]}>
          <Icon name={icon} size={24} tone="primary" />
        </View>
      ) : null}

      <View style={styles.text}>
        {eyebrow != null ? (
          <ThemedText variant="label" tone="primary">
            {eyebrow}
          </ThemedText>
        ) : null}
        <ThemedText variant="largeTitle" numberOfLines={2}>
          {title}
        </ThemedText>
        {subtitle != null ? (
          <ThemedText variant="subhead" tone="secondary" style={styles.subtitle}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>

      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconTile: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
  text: {
    flex: 1,
    gap: spacing.xs,
  },
  subtitle: {
    backgroundColor: 'transparent',
  },
});
