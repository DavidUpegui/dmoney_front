import { type ChangeEvent, createElement, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useColors, useTheme } from '@/lib/theme';
import { radius, type } from '@/theme';

type DateFieldProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
};

export function DateField({ value, onChange, label = 'Date', error }: DateFieldProps) {
  const colors = useColors();
  const { scheme } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      <ThemedText variant="label" tone="secondary">
        {label}
      </ThemedText>
      {createElement('input', {
        type: 'date',
        value,
        'aria-label': label,
        onChange: (event: ChangeEvent<HTMLInputElement>) => onChange(event.currentTarget.value),
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        style: {
          boxSizing: 'border-box',
          width: '100%',
          minHeight: 48,
          padding: '10px 12px',
          borderRadius: radius.lg,
          border: `1px solid ${
            error != null ? colors.danger : focused ? colors.primary : colors.hairline
          }`,
          outline: 'none',
          background: colors.sunken,
          color: colors.ink,
          colorScheme: scheme,
          fontFamily: type.body.fontFamily,
          fontSize: type.body.fontSize,
          lineHeight: `${type.body.lineHeight}px`,
        },
      })}
      {error != null ? (
        <ThemedText variant="caption" tone="danger">
          {error}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
});
