import { StyleSheet, View } from 'react-native';

import { useColors } from '@/lib/theme';
import { layout } from '@/theme';

/**
 * Fixed second border at the top of a form sheet. The real border is the native
 * sheet edge (10 px radius); this line sits 5 px below it and stays fixed while
 * the form scrolls underneath.
 */
export function FormSheetTopRule() {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <View style={[styles.line, { backgroundColor: colors.primary }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 5,
    paddingBottom: 10,
    paddingHorizontal: layout.screenPadding,
  },
  line: {
    height: 1,
  },
});
