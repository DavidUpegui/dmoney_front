import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { CATEGORY_COLORS, categoryColorLabel } from '@/lib/category-colors';
import { useColors, useTheme } from '@/lib/theme';
import { radius, spacing } from '@/theme';

type ColorPickerProps = {
  value: string | null;
  onChange: (value: string | null) => void;
  noneLabel?: string;
  label?: string;
};

/**
 * Inline palette selector. `null` renders the "none" swatch: the default color
 * on a category, or "inherit" on a subcategory.
 */
export function ColorPicker({
  value,
  onChange,
  noneLabel = 'Default color',
  label = 'Color',
}: ColorPickerProps) {
  const colors = useColors();
  const { scheme } = useTheme();

  return (
    <View style={styles.container}>
      <ThemedText variant="subhead">{label}</ThemedText>
      <View style={styles.grid}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={noneLabel}
          accessibilityState={{ selected: value == null }}
          onPress={() => onChange(null)}
          style={[
            styles.swatch,
            styles.noneSwatch,
            {
              backgroundColor: colors.sunken,
              borderColor: value == null ? colors.ink : colors.hairline,
            },
          ]}
        >
          <Icon name="close" size={14} tone="faint" />
        </Pressable>

        {CATEGORY_COLORS.map((option) => {
          const selected = value === option.token;
          const hex = scheme === 'dark' ? option.dark : option.light;

          return (
            <Pressable
              key={option.token}
              accessibilityRole="button"
              accessibilityLabel={`${label} ${option.label}`}
              accessibilityState={{ selected }}
              onPress={() => onChange(option.token)}
              style={[
                styles.swatch,
                {
                  backgroundColor: hex,
                  borderColor: selected ? colors.ink : 'transparent',
                },
              ]}
            />
          );
        })}
      </View>
      <ThemedText variant="caption" tone="faint">
        {value == null ? noneLabel : (categoryColorLabel(value) ?? value)}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  swatch: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    borderWidth: 2,
  },
  noneSwatch: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
