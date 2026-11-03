import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { useColors, useTheme } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';
import { formatDisplayDate, fromIsoDate, toIsoDate } from '@/utils/date';

type DateFieldProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
};

export function DateField({ value, onChange, label = 'Date', error }: DateFieldProps) {
  const colors = useColors();
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => fromIsoDate(value));

  const openPicker = () => {
    setDraft(fromIsoDate(value));
    setOpen(true);
  };

  const commit = () => {
    onChange(toIsoDate(draft));
    setOpen(false);
  };

  const close = () => setOpen(false);

  return (
    <View style={styles.container}>
      <ThemedText variant="label" tone="secondary">
        {label}
      </ThemedText>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={{ text: formatDisplayDate(value) }}
        onPress={openPicker}
        style={({ pressed }) => [
          styles.field,
          {
            backgroundColor: colors.sunken,
            borderColor: error != null ? colors.danger : colors.hairline,
          },
          pressed && styles.pressed,
        ]}
      >
        <Icon name="calendar" size={18} tone="faint" />
        <ThemedText variant="body" style={styles.fieldText}>
          {formatDisplayDate(value)}
        </ThemedText>
        <Icon name="chevron" size={16} tone="faint" />
      </Pressable>

      {error != null ? (
        <ThemedText variant="caption" tone="danger">
          {error}
        </ThemedText>
      ) : null}

      {open && Platform.OS === 'android' ? (
        <DateTimePicker
          value={draft}
          mode="date"
          display="spinner"
          presentation="dialog"
          accentColor={colors.primary}
          themeVariant={isDark ? 'dark' : 'light'}
          onValueChange={(_event, date) => {
            onChange(toIsoDate(date));
            setOpen(false);
          }}
          onDismiss={close}
        />
      ) : null}

      {Platform.OS === 'ios' ? (
        <Modal
          visible={open}
          transparent
          animationType="slide"
          onRequestClose={close}
        >
          <Pressable
            style={[styles.backdrop, { backgroundColor: colors.scrim }]}
            accessibilityLabel="Dismiss date picker"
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
              <ThemedText variant="title">{label}</ThemedText>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cancel date"
                hitSlop={spacing.sm}
                onPress={close}
              >
                <ThemedText variant="buttonSmall" tone="primary">
                  Cancel
                </ThemedText>
              </Pressable>
            </View>

            <DateTimePicker
              value={draft}
              mode="date"
              display="inline"
              accentColor={colors.primary}
              themeVariant={isDark ? 'dark' : 'light'}
              onValueChange={(_event, date) => setDraft(date)}
            />

            <Button title="Done" onPress={commit} />
          </View>
        </Modal>
      ) : null}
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
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderCurve: 'continuous',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    gap: spacing.md,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: radius.full,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
