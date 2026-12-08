import { type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { TextInput } from '@/components/text-input';
import { formatMoneyInput } from '@/utils/money';

type CurrencyInputProps = Omit<TextInputProps, 'value' | 'onChangeText'> & {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
};

/** COP amount input: `$` prefix, live thousands dots and comma decimals. */
export function CurrencyInput({
  label,
  value,
  onChangeText,
  error,
  placeholder = '0',
  ...props
}: CurrencyInputProps) {
  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={(text) => onChangeText(formatMoneyInput(text))}
      error={error}
      placeholder={placeholder}
      keyboardType="decimal-pad"
      leading={
        <ThemedText variant="amountSymbol" tone="secondary">
          $
        </ThemedText>
      }
      {...props}
    />
  );
}
