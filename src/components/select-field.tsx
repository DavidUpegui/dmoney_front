import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryIcon } from '@/components/category-icon';
import { Icon } from '@/components/icon';
import { ListGroup } from '@/components/list-group';
import { ListRow } from '@/components/list-row';
import { SearchField } from '@/components/search-field';
import { ThemedText } from '@/components/themed-text';
import { categoryColorTint } from '@/lib/category-colors';
import { useColors, useTheme } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
  icon?: string | null;
  color?: string | null;
};

type SelectFieldProps = {
  label: string;
  value: string | null;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  emptyLabel?: string;
  disabled?: boolean;
  error?: string;
  title?: string;
};

export function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  emptyLabel = 'No options yet',
  disabled = false,
  error,
  title,
}: SelectFieldProps) {
  const colors = useColors();
  const { scheme } = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selected = options.find((option) => option.value === value);
  const showSearch = options.length > 5;

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (term.length === 0) {
      return options;
    }
    return options.filter((option) =>
      `${option.label} ${option.description ?? ''}`.toLowerCase().includes(term),
    );
  }, [options, query]);

  const close = () => {
    setOpen(false);
    setQuery('');
  };

  const choose = (next: string) => {
    onChange(next);
    close();
  };

  return (
    <View style={styles.container}>
      <ThemedText variant="label" tone="secondary">
        {label}
      </ThemedText>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        accessibilityValue={selected != null ? { text: selected.label } : undefined}
        disabled={disabled}
        onPress={disabled ? undefined : () => setOpen(true)}
        style={({ pressed }) => [
          styles.field,
          {
            backgroundColor: colors.sunken,
            borderColor: error != null ? colors.danger : colors.hairline,
            opacity: disabled ? 0.55 : 1,
          },
          pressed && styles.pressed,
        ]}
      >
        {selected != null ? (
          <View
            style={[
              styles.iconTile,
              { backgroundColor: categoryColorTint(selected.color, scheme) },
            ]}
          >
            <CategoryIcon icon={selected.icon} color={selected.color} size={16} />
          </View>
        ) : null}
        <ThemedText
          variant="body"
          tone={selected != null ? 'default' : 'secondary'}
          style={styles.fieldText}
          numberOfLines={1}
        >
          {selected?.label ?? placeholder}
        </ThemedText>
        <Icon name="chevron" size={16} tone="faint" />
      </Pressable>

      {error != null ? (
        <ThemedText variant="caption" tone="danger">
          {error}
        </ThemedText>
      ) : null}

      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <Pressable
          style={[styles.backdrop, { backgroundColor: colors.scrim }]}
          accessibilityLabel={`Dismiss ${label.toLowerCase()} list`}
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
            <ThemedText variant="title">{title ?? label}</ThemedText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Close ${label.toLowerCase()} list`}
              hitSlop={spacing.sm}
              onPress={close}
            >
              <ThemedText variant="buttonSmall" tone="primary">
                Close
              </ThemedText>
            </Pressable>
          </View>

          {showSearch ? (
            <SearchField value={query} onChangeText={setQuery} placeholder={`Search ${label}`} />
          ) : null}

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={styles.scroll}
            contentContainerStyle={styles.content}
          >
            {filtered.length === 0 ? (
              <ThemedText variant="subhead" tone="secondary">
                {query.trim().length > 0 ? 'No matches' : emptyLabel}
              </ThemedText>
            ) : (
              <ListGroup>
                {filtered.map((option, index) => (
                  <ListRow
                    key={option.value}
                    title={option.label}
                    subtitle={option.description !== '' ? option.description : undefined}
                    icon={
                      <CategoryIcon
                        icon={option.icon}
                        color={option.color}
                        size={18}
                        testID={`select-option-icon-${option.value}`}
                      />
                    }
                    iconBackground={categoryColorTint(option.color, scheme)}
                    divider={index > 0}
                    trailing={
                      option.value === value ? <Icon name="check" size={16} tone="primary" /> : null
                    }
                    onPress={() => choose(option.value)}
                  />
                ))}
              </ListGroup>
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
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
  iconTile: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    borderCurve: 'continuous',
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
    maxHeight: '82%',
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
  scroll: {
    flexShrink: 1,
  },
  content: {
    paddingBottom: spacing.sm,
  },
});
