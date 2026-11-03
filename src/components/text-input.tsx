import { type ReactNode, useState } from 'react';
import {
  StyleSheet,
  TextInput as RNTextInput,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
  View,
} from 'react-native';

import { useKeyboardScroll } from '@/lib/keyboard-scroll';
import { useColors } from '@/lib/theme';
import { radius, spacing, type } from '@/theme';
import { ThemedText } from './themed-text';

type TextInputFieldProps = TextInputProps & {
  label: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  /** Rendered inside the field, before the text. Used for the currency symbol. */
  leading?: ReactNode;
  /** Scrolls the field above the keyboard on focus. Defaults to true. */
  scrollOnFocus?: boolean;
};

export function TextInput({
  label,
  error,
  containerStyle,
  leading,
  scrollOnFocus = true,
  style,
  onFocus,
  onBlur,
  ...props
}: TextInputFieldProps) {
  const colors = useColors();
  const scrollToInput = useKeyboardScroll();
  const [focused, setFocused] = useState(false);

  const borderColor = error != null ? colors.danger : focused ? colors.primary : colors.hairline;

  return (
    <View style={[styles.container, containerStyle]}>
      <ThemedText variant="label" tone="secondary">
        {label}
      </ThemedText>
      <View
        style={[
          styles.inputWrap,
          { backgroundColor: colors.sunken, borderColor },
          props.multiline && styles.multilineWrap,
        ]}
      >
        {leading}
        <RNTextInput
          accessibilityLabel={label}
          placeholderTextColor={colors.placeholder}
          onFocus={(event) => {
            setFocused(true);
            if (scrollOnFocus && typeof event.target === 'number') {
              scrollToInput(event.target);
            }
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, { color: colors.ink }, props.multiline && styles.multiline, style]}
          {...props}
        />
      </View>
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
  inputWrap: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  multilineWrap: {
    minHeight: 96,
    alignItems: 'flex-start',
  },
  input: {
    ...type.body,
    flex: 1,
    padding: 0,
  },
  multiline: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
});
