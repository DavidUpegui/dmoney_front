import { StyleSheet, View } from 'react-native';

import { IconButton } from '@/components/icon-button';
import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { useColors } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';

type FormSheetHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  icon: IconName;
  onClose?: () => void;
};

/**
 * Editorial hero for form sheets. The native header is hidden so this carries
 * the title, an eyebrow, a subtitle and the close action.
 */
export function FormSheetHeader({
  eyebrow,
  title,
  subtitle,
  icon,
  onClose,
}: FormSheetHeaderProps) {
  const colors = useColors();

  return (
    <View style={styles.header}>
      <View style={[styles.iconTile, { backgroundColor: colors.primarySurface }]}>
        <Icon name={icon} size={24} tone="primary" />
      </View>

      <View style={styles.text}>
        <ThemedText variant="label" tone="primary">
          {eyebrow}
        </ThemedText>
        <ThemedText variant="largeTitle" numberOfLines={2}>
          {title}
        </ThemedText>
        {subtitle != null ? (
          <ThemedText variant="subhead" tone="secondary">
            {subtitle}
          </ThemedText>
        ) : null}
      </View>

      {onClose != null ? (
        <IconButton name="close" accessibilityLabel="Close" onPress={onClose} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: layout.sectionGap,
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
    gap: 2,
  },
});
