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
  eyebrowIcon?: IconName;
  leading?: ReactNode;
  trailing?: ReactNode;
};

/**
 * Editorial header shared by every screen: icon tile,
 * optional eyebrow, large display title and a trailing action.
 */
export function HeroHeader({
  title,
  icon,
  eyebrow,
  eyebrowIcon,
  leading,
  trailing,
}: HeroHeaderProps) {
  const colors = useColors();

  return (
    <View style={styles.row}>
      {leading}
      {icon != null ? (
        <View style={[styles.iconTile, { backgroundColor: colors.primarySurface }]}>
          <Icon name={icon} size={24} tone="primary" />
        </View>
      ) : null}

      <View style={styles.text}>
        {eyebrow != null ? (
          <View style={styles.eyebrowRow}>
            {eyebrowIcon != null ? <Icon name={eyebrowIcon} size={14} tone="primary" /> : null}
            <ThemedText variant="label" tone="primary">
              {eyebrow}
            </ThemedText>
          </View>
        ) : null}
        <ThemedText variant="largeTitle" numberOfLines={2} style={styles.title}>
          {title}
        </ThemedText>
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
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    marginTop: -4,
  },
});
