import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AmountText } from '@/components/amount-text';
import { Button } from '@/components/button';
import { CategoryIcon } from '@/components/category-icon';
import { ErrorState } from '@/components/error-state';
import { FormBanner } from '@/components/form-banner';
import { FormSection } from '@/components/form-section';
import { Header } from '@/components/header';
import { IconButton } from '@/components/icon-button';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { Spinner } from '@/components/spinner';
import { Tag } from '@/components/tag';
import { ThemedText } from '@/components/themed-text';
import { TypeBadge } from '@/components/type-badge';
import { useCategories, useSubcategories } from '@/lib/categories';
import { categoryColorTint } from '@/lib/category-colors';
import { confirmDestructive } from '@/lib/confirm';
import { useDeleteMovement, useMovement } from '@/lib/movements';
import { useTags } from '@/lib/tags';
import { useColors, useTheme } from '@/lib/theme';
import { layout, spacing } from '@/theme';
import { formatDisplayDate } from '@/utils/date';
import { errorMessage } from '@/utils/error-message';

export default function MovementDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { push, back } = useRouter();
  const colors = useColors();
  const { scheme } = useTheme();
  const movement = useMovement(id);
  const categories = useCategories();
  const subcategories = useSubcategories(movement.data?.categoryId ?? '');
  const tags = useTags();
  const removeMovement = useDeleteMovement();

  const data = movement.data;
  const category = (categories.data ?? []).find((item) => item.id === data?.categoryId);
  const subcategory = (subcategories.data ?? []).find(
    (item) => item.subcategoryId === data?.subcategoryId,
  );
  const tagNameById = new Map((tags.data ?? []).map((tag) => [tag.id, tag.name]));
  const tagNames = (data?.tagIds ?? [])
    .map((tagId) => tagNameById.get(tagId))
    .filter((name): name is string => name != null);

  const onDelete = () => {
    confirmDestructive({
      title: 'Delete movement',
      message: 'This movement will be permanently removed.',
      onConfirm: () => removeMovement.mutate(id, { onSuccess: () => back() }),
    });
  };

  const ready = !movement.isLoading && data != null;

  return (
    <Screen
      scroll={ready}
      header={
        <Header
          title="Movement"
          eyebrowIcon="movements"
          eyebrow="MOVEMENT"
          leading={<IconButton name="back" accessibilityLabel="Back" onPress={back} />}
          action={
            <IconButton
              name="pencil"
              accessibilityLabel="Edit movement"
              onPress={() => push(`/movements/${id}/edit`)}
              style={[
                styles.editButton,
                { backgroundColor: colors.surface, borderColor: colors.hairline },
              ]}
            />
          }
        />
      }
    >
      <Stack.Screen options={{ title: 'Movement', headerShown: false }} />

      {movement.isLoading ? (
        <View style={styles.center}>
          <Spinner />
        </View>
      ) : movement.isError || data == null ? (
        <ErrorState
          message={errorMessage(movement.error)}
          onRetry={() => void movement.refetch()}
        />
      ) : (
        <View style={styles.container}>
          <View style={styles.summary}>
            <AmountText amount={data.amount} type={data.type} variant="numericHero" />
            <TypeBadge type={data.type} />
          </View>

          {removeMovement.error != null ? (
            <FormBanner message={errorMessage(removeMovement.error)} />
          ) : null}

          <FormSection title="Details">
            <ListRow
              title={category?.name ?? 'Category'}
              subtitle="Category"
              icon={<CategoryIcon icon={category?.icon} color={category?.color} size={18} />}
              iconBackground={categoryColorTint(category?.color, scheme)}
            />
            <ListRow
              title={subcategory?.subcategoryName ?? 'Subcategory'}
              subtitle="Subcategory"
              icon={
                <CategoryIcon
                  icon={subcategory?.icon ?? category?.icon}
                  color={subcategory?.color ?? category?.color}
                  size={18}
                />
              }
              iconBackground={categoryColorTint(subcategory?.color ?? category?.color, scheme)}
              divider
            />
            <ListRow title={formatDisplayDate(data.date)} subtitle="Date" divider />
            <ListRow
              title={data.description.length > 0 ? data.description : 'No description'}
              subtitle="Description"
              divider
            />
          </FormSection>

          <FormSection title="Tags">
            {tagNames.length > 0 ? (
              <View style={styles.tags}>
                {tagNames.map((name) => (
                  <Tag key={name} label={name} />
                ))}
              </View>
            ) : (
              <ThemedText variant="subhead" tone="secondary">
                No tags
              </ThemedText>
            )}
          </FormSection>

          <Button
            title="Delete movement"
            variant="destructive"
            icon="trash"
            loading={removeMovement.isPending}
            onPress={onDelete}
          />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.lg,
    gap: layout.sectionGap,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  editButton: {
    borderWidth: 1,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
