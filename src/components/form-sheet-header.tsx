import { StyleSheet, View } from 'react-native';

import { HeroHeader } from '@/components/hero-header';
import { IconButton } from '@/components/icon-button';
import type { IconName } from '@/components/icon';
import { useColors } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';

type FormSheetHeaderProps = {
  eyebrow: string;
  title: string;
  icon: IconName;
  onClose?: () => void;
};

/**
 * Editorial hero for form sheets. The native header is hidden so this carries
 * the title, an eyebrow and the close action.
 */
export function FormSheetHeader({
  eyebrow,
  title,
  icon,
  onClose,
}: FormSheetHeaderProps) {
  const colors = useColors();

  return (
    <View style={styles.header}>
      <View style={styles.topRule}>
        <View style={[styles.rulePrimary, { backgroundColor: colors.primary }]} />
        <View style={[styles.ruleHairline, { backgroundColor: colors.hairline }]} />
      </View>
      <HeroHeader
        icon={icon}
        eyebrow={eyebrow}
        title={title}
        trailing={
          onClose != null ? (
            <IconButton name="close" accessibilityLabel="Close" onPress={onClose} />
          ) : undefined
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: layout.sectionGap,
  },
  topRule: {
    gap: 1,
    marginBottom: spacing.sm,
  },
  rulePrimary: {
    height: StyleSheet.hairlineWidth,
    borderRadius: radius.full,
  },
  ruleHairline: {
    height: StyleSheet.hairlineWidth,
  },
});
