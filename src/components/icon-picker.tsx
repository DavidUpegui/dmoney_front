import { useMemo, useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CATEGORY_ICON_OPTIONS,
  CategoryIcon,
  categoryIconLabel,
  type CategoryIconOption,
} from '@/components/category-icon';
import { Icon } from '@/components/icon';
import { SearchField } from '@/components/search-field';
import { ThemedText } from '@/components/themed-text';
import { useColors } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';

type IconPickerProps = {
  value: string | null;
  color: string | null;
  onChange: (value: string | null) => void;
  /** Icon shown when the value is unset; used by subcategories to preview inheritance. */
  inheritedIcon?: string | null;
  /** Color used to tint the preview; used by subcategories to preview inheritance. */
  inheritedColor?: string | null;
  noneLabel?: string;
  label?: string;
  /** Custom trigger; receives the function that opens the sheet. */
  trigger?: (open: () => void) => ReactNode;
};

function matches(option: CategoryIconOption, term: string): boolean {
  const haystack = [option.label, option.slug, option.slug.replace(/-/g, ' '), option.keywords]
    .join(' ')
    .toLowerCase();
  return haystack.includes(term);
}

/**
 * Modal selector over the curated Lucide catalog. Selecting an icon applies it
 * immediately; the "none" row clears it back to the default or inherited value.
 */
export function IconPicker({
  value,
  color,
  onChange,
  inheritedIcon = null,
  inheritedColor = null,
  noneLabel = 'Default icon',
  label = 'Icon',
  trigger,
}: IconPickerProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const options = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term.length === 0
      ? CATEGORY_ICON_OPTIONS
      : CATEGORY_ICON_OPTIONS.filter((option) => matches(option, term));
  }, [query]);

  const effectiveIcon = value ?? inheritedIcon;
  const effectiveColor = color ?? inheritedColor;
  const current = categoryIconLabel(value) ?? noneLabel;

  const choose = (slug: string | null) => {
    onChange(slug);
    setOpen(false);
    setQuery('');
  };

  const close = () => {
    setOpen(false);
    setQuery('');
  };

  return (
    <View style={styles.container}>
      {trigger != null ? (
        trigger(() => setOpen(true))
      ) : (
        <>
          <ThemedText variant="subhead">{label}</ThemedText>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => setOpen(true)}
            style={({ pressed }) => [
              styles.field,
              { backgroundColor: colors.sunken, borderColor: colors.hairline },
              pressed && styles.pressed,
            ]}
          >
            <CategoryIcon icon={effectiveIcon} color={effectiveColor} size={18} />
            <ThemedText
              variant="subhead"
              tone="secondary"
              style={styles.fieldText}
              numberOfLines={1}
            >
              {current}
            </ThemedText>
            <Icon name="chevron" size={16} tone="faint" />
          </Pressable>
        </>
      )}

      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <Pressable
          style={[styles.backdrop, { backgroundColor: colors.scrim }]}
          accessibilityLabel="Dismiss icon picker"
          onPress={close}
        />
        <View
          style={[
            styles.panel,
            { backgroundColor: colors.canvas, paddingBottom: insets.bottom + spacing.md },
          ]}
        >
          <View style={[styles.grabber, { backgroundColor: colors.hairline }]} />
          <View style={styles.header}>
            <ThemedText variant="title">Choose icon</ThemedText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close icon picker"
              hitSlop={spacing.sm}
              onPress={close}
            >
              <ThemedText variant="buttonSmall" tone="primary">
                Close
              </ThemedText>
            </Pressable>
          </View>

          <SearchField value={query} onChangeText={setQuery} placeholder="Search icons" />

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={styles.scroll}
            contentContainerStyle={styles.content}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={noneLabel}
              accessibilityState={{ selected: value == null }}
              onPress={() => choose(null)}
              style={[
                styles.noneRow,
                {
                  backgroundColor: value == null ? colors.primarySurface : colors.surface,
                  borderColor: value == null ? colors.primary : colors.hairline,
                },
              ]}
            >
              <CategoryIcon icon={effectiveIcon} color={effectiveColor} size={18} />
              <ThemedText variant="subhead" style={styles.fieldText}>
                {noneLabel}
              </ThemedText>
              {value == null ? <Icon name="check" size={16} tone="primary" /> : null}
            </Pressable>

            {options.length === 0 ? (
              <ThemedText variant="subhead" tone="secondary">
                No icons match “{query.trim()}”
              </ThemedText>
            ) : (
              <View style={styles.grid}>
                {options.map((option) => {
                  const selected = value === option.slug;

                  return (
                    <Pressable
                      key={option.slug}
                      accessibilityRole="button"
                      accessibilityLabel={`${option.label} icon`}
                      accessibilityState={{ selected }}
                      onPress={() => choose(option.slug)}
                      style={[
                        styles.cell,
                        {
                          backgroundColor: selected ? colors.primarySurface : colors.surface,
                          borderColor: selected ? colors.primary : colors.hairline,
                        },
                      ]}
                    >
                      <CategoryIcon icon={option.slug} color={effectiveColor} size={22} />
                    </Pressable>
                  );
                })}
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  field: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  fieldText: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  panel: {
    marginTop: 'auto',
    maxHeight: '88%',
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderCurve: 'continuous',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    gap: layout.fieldGap,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    gap: layout.fieldGap,
    paddingBottom: spacing.sm,
  },
  scroll: {
    flexShrink: 1,
  },
  noneRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  cell: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
});
