import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { CategoryIconTile, categoryIconLabel } from '@/components/category-icon';
import { ColorPicker } from '@/components/color-picker';
import { FormBanner } from '@/components/form-banner';
import { FormSection } from '@/components/form-section';
import { Icon } from '@/components/icon';
import { IconPicker } from '@/components/icon-picker';
import { TextInput } from '@/components/text-input';
import { ThemedText } from '@/components/themed-text';
import { categoryColorLabel } from '@/lib/category-colors';
import { useColors } from '@/lib/theme';
import { layout, radius, spacing } from '@/theme';
import { validateDescription, validateName } from '@/utils/field-validation';

export type SubcategoryFormValues = {
  name: string;
  description: string;
  icon: string | null;
  color: string | null;
};

type SubcategoryFormProps = {
  defaultValues?: SubcategoryFormValues;
  inheritedIcon?: string | null;
  inheritedColor?: string | null;
  submitLabel: string;
  submitting?: boolean;
  error?: string;
  onDelete?: () => void;
  deleting?: boolean;
  onArchive?: () => void;
  archiving?: boolean;
  archiveLabel?: string;
  onMerge?: () => void;
  onSubmit: (values: SubcategoryFormValues) => void;
};

export function SubcategoryForm({
  defaultValues,
  inheritedIcon = null,
  inheritedColor = null,
  submitLabel,
  submitting = false,
  error,
  onDelete,
  deleting = false,
  onArchive,
  archiving = false,
  archiveLabel = 'Archive subcategory',
  onMerge,
  onSubmit,
}: SubcategoryFormProps) {
  const colors = useColors();
  const [name, setName] = useState(defaultValues?.name ?? '');
  const [description, setDescription] = useState(defaultValues?.description ?? '');
  const [icon, setIcon] = useState<string | null>(defaultValues?.icon ?? null);
  const [color, setColor] = useState<string | null>(defaultValues?.color ?? null);
  const [errors, setErrors] = useState<{ name?: string; description?: string }>({});

  const effectiveIcon = icon ?? inheritedIcon;
  const effectiveColor = color ?? inheritedColor;

  const submit = () => {
    const nextErrors = {
      name: validateName(name),
      description: validateDescription(description),
    };
    setErrors(nextErrors);
    if (nextErrors.name != null || nextErrors.description != null) {
      return;
    }
    onSubmit({ name: name.trim(), description: description.trim(), icon, color });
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
          placeholder="Rent"
        />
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

      <FormSection title="Appearance" footer="Unset values inherit from the category.">
        <IconPicker
          value={icon}
          color={color}
          inheritedIcon={inheritedIcon}
          inheritedColor={inheritedColor}
          onChange={setIcon}
          noneLabel="Inherit icon from category"
          trigger={(open) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Change icon"
              onPress={open}
              style={({ pressed }) => [styles.preview, pressed && styles.pressed]}
            >
              <View style={styles.iconTrigger}>
                <CategoryIconTile icon={effectiveIcon} color={effectiveColor} size={24} />
                <View
                  style={[
                    styles.editBadge,
                    { backgroundColor: colors.surface, borderColor: colors.hairline },
                  ]}
                >
                  <Icon name="pencil" size={14} tone="secondary" />
                </View>
              </View>
              <View style={styles.previewText}>
                <ThemedText variant="rowTitle">
                  {icon != null ? categoryIconLabel(icon) : 'Inherit icon'}
                </ThemedText>
                <ThemedText variant="caption" tone="secondary">
                  {color != null ? categoryColorLabel(color) : 'Inherit color'}
                </ThemedText>
              </View>
            </Pressable>
          )}
        />
        <ColorPicker
          value={color}
          onChange={setColor}
          noneLabel="Inherit color from category"
        />
      </FormSection>

      <View style={styles.actions}>
        <Button title={submitLabel} size="lg" loading={submitting} onPress={submit} />
        {onMerge != null ? (
          <Button
            title="Move movements to another subcategory"
            variant="secondary"
            onPress={onMerge}
          />
        ) : null}
        {onArchive != null ? (
          <Button
            title={archiveLabel}
            variant="secondary"
            loading={archiving}
            onPress={onArchive}
          />
        ) : null}
        {onDelete != null ? (
          <Button
            title="Delete subcategory"
            variant="destructive"
            loading={deleting}
            onPress={onDelete}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: layout.sectionGap,
  },
  preview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconTrigger: {
    width: 44,
    height: 44,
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
  actions: {
    gap: spacing.sm,
  },
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
});
