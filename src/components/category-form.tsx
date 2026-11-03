import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { CategoryIconTile, categoryIconLabel } from '@/components/category-icon';
import { ColorPicker } from '@/components/color-picker';
import { FormBanner } from '@/components/form-banner';
import { FormSection } from '@/components/form-section';
import { Icon } from '@/components/icon';
import { IconPicker } from '@/components/icon-picker';
import { SegmentedControl } from '@/components/segmented-control';
import { TextInput } from '@/components/text-input';
import { ThemedText } from '@/components/themed-text';
import { categoryColorLabel } from '@/lib/category-colors';
import { useColors } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';
import type { CategoryType } from '@/types';
import { validateDescription, validateName } from '@/utils/field-validation';

export type CategoryFormValues = {
  name: string;
  description: string;
  type: CategoryType;
  icon: string | null;
  color: string | null;
};

type CategoryFormProps = {
  defaultValues?: CategoryFormValues;
  submitLabel: string;
  submitting?: boolean;
  error?: string;
  onSubmit: (values: CategoryFormValues) => void;
};

const TYPE_OPTIONS = [
  { value: 'INCOME' as const, label: 'Income' },
  { value: 'OUTCOME' as const, label: 'Outcome' },
];

export function CategoryForm({
  defaultValues,
  submitLabel,
  submitting = false,
  error,
  onSubmit,
}: CategoryFormProps) {
  const colors = useColors();
  const [name, setName] = useState(defaultValues?.name ?? '');
  const [description, setDescription] = useState(defaultValues?.description ?? '');
  const [type, setType] = useState<CategoryType>(defaultValues?.type ?? 'OUTCOME');
  const [icon, setIcon] = useState<string | null>(defaultValues?.icon ?? null);
  const [color, setColor] = useState<string | null>(defaultValues?.color ?? null);
  const [errors, setErrors] = useState<{ name?: string; description?: string }>({});

  const submit = () => {
    const nextErrors = {
      name: validateName(name),
      description: validateDescription(description),
    };
    setErrors(nextErrors);
    if (nextErrors.name != null || nextErrors.description != null) {
      return;
    }
    onSubmit({ name: name.trim(), description: description.trim(), type, icon, color });
  };

  return (
    <View style={styles.container}>
      {error != null ? <FormBanner message={error} /> : null}

      <FormSection>
        <TextInput
          label="Name"
          value={name}
          onChangeText={setName}
          error={errors.name}
          autoCapitalize="sentences"
          placeholder="Groceries"
        />
        <View style={styles.field}>
          <ThemedText variant="subhead">Type</ThemedText>
          <SegmentedControl
            accessibilityLabel="Type"
            options={TYPE_OPTIONS}
            value={type}
            onChange={setType}
          />
        </View>
        <TextInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          error={errors.description}
          multiline
          numberOfLines={3}
          style={styles.multiline}
          placeholder="Optional"
        />
      </FormSection>

      <FormSection title="Appearance">
        <View style={styles.preview}>
          <IconPicker
            value={icon}
            color={color}
            onChange={setIcon}
            noneLabel="Default icon"
            trigger={(open) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Change icon"
                onPress={open}
                style={({ pressed }) => [styles.iconTrigger, pressed && styles.pressed]}
              >
                <CategoryIconTile icon={icon} color={color} size={24} />
                <View
                  style={[
                    styles.editBadge,
                    { backgroundColor: colors.surface, borderColor: colors.hairline },
                  ]}
                >
                  <Icon name="pencil" size={14} tone="secondary" />
                </View>
              </Pressable>
            )}
          />
          <View style={styles.previewText}>
            <ThemedText variant="rowTitle">
              {categoryIconLabel(icon) ?? 'Default icon'}
            </ThemedText>
            <ThemedText variant="caption" tone="secondary">
              {categoryColorLabel(color) ?? 'Default color'}
            </ThemedText>
          </View>
        </View>
        <ColorPicker
          value={color}
          onChange={setColor}
          noneLabel="Default color"
        />
      </FormSection>

      <Button title={submitLabel} size="lg" loading={submitting} onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: layout.sectionGap,
  },
  field: {
    gap: spacing.xs,
  },
  preview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconTrigger: {
    alignSelf: 'flex-start',
  },
  pressed: {
    opacity: 0.7,
  },
  editBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  previewText: {
    flex: 1,
    gap: 1,
  },
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
});
