import { StyleSheet, View } from 'react-native';

import { HeroHeader } from '@/components/hero-header';
import { IconButton } from '@/components/icon-button';
import type { IconName } from '@/components/icon';
import { layout, spacing } from '@/theme';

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
  return (
    <View style={styles.header}>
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
    marginTop: spacing.xs,
    marginBottom: layout.sectionGap,
  },
});
