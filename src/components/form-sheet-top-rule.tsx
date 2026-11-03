import { StyleSheet, View } from 'react-native';

import { useColors } from '@/lib/theme';
import { layout } from '@/theme';

/**
 * Fixed double rule at the top of a form sheet. It stays visible while the
 * form content scrolls underneath.
 */
export function FormSheetTopRule() {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <View style={[styles.primary, { backgroundColor: colors.primary }]} />
      <View style={[styles.hairline, { backgroundColor: colors.hairline }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 1,
    paddingHorizontal: layout.screenPadding,
  },
  primary: {
    height: 1,
  },
  hairline: {
    height: 1,
  },
});
