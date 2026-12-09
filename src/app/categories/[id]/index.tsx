import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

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
import { ThemedText } from '@/components/themed-text';
import { TypeBadge } from '@/components/type-badge';
import {
  useArchiveCategory,
  useCategory,
  useDeleteCategory,
  useSubcategories,
} from '@/lib/categories';
import { categoryColorTint } from '@/lib/category-colors';
import { confirmDestructive } from '@/lib/confirm';
import { useTheme } from '@/lib/theme';
import { layout, spacing } from '@/theme';
import { ApiError } from '@/types';
import { errorMessage, movementCountFromError } from '@/utils/error-message';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { push, back } = useRouter();
  const { scheme } = useTheme();
  const category = useCategory(id);
  const subcategories = useSubcategories(id);
  const removeCategory = useDeleteCategory();
  const archiveCategory = useArchiveCategory();

  const onDelete = () => {
    confirmDestructive({
      title: 'Delete category',
      message: `Delete "${category.data?.name ?? 'this category'}" and all its subcategories?`,
      onConfirm: () => removeCategory.mutate(id, { onSuccess: () => back() }),
    });
  };

  const subcategoryList = subcategories.data ?? [];
  const categoryData = category.data;
  const archived = categoryData?.archivedAt != null;
  const deleteBlocked =
    removeCategory.error instanceof ApiError && removeCategory.error.status === 409;
  const movementCount = movementCountFromError(removeCategory.error);
  const ready = !category.isLoading && categoryData != null;

  return (
    <Screen
      scroll={ready}
      header={
        <Header
          title={categoryData?.name ?? 'Category'}
          eyebrowIcon="grid"
          eyebrow="DETAILS"
          leading={
            <IconButton name="back" accessibilityLabel="Back" onPress={back} />
          }
        />
      }
    >
      <Stack.Screen
        options={{ headerShown: false, title: categoryData?.name ?? 'Category' }}
      />

      {category.isLoading ? (
        <View style={styles.center}>
          <Spinner />
        </View>
      ) : category.isError || categoryData == null ? (
        <ErrorState
          message={errorMessage(category.error)}
          onRetry={() => void category.refetch()}
        />
      ) : (
        <View style={styles.container}>
          <FormSection
            title="Category"
            footer={
              archived
                ? 'Archived — not available for new movements. Existing movements keep it in their history.'
                : undefined
            }
          >
            <ListRow
              title={categoryData.name}
              subtitle={categoryData.description.length > 0 ? categoryData.description : undefined}
              icon={
                <CategoryIcon
                  icon={categoryData.icon}
                  color={categoryData.color}
                  size={18}
                  testID={`category-icon-${categoryData.id}`}
                />
              }
              iconBackground={categoryColorTint(categoryData.color, scheme)}
              trailing={<TypeBadge type={categoryData.type} />}
            />
          </FormSection>

          {removeCategory.error != null ? (
            <FormBanner
              message={errorMessage(removeCategory.error, {
                409: 'This category still has movements',
              })}
            />
          ) : null}
          {archiveCategory.error != null ? (
            <FormBanner message={errorMessage(archiveCategory.error)} />
          ) : null}

          {deleteBlocked ? (
            <View style={styles.blocked}>
              <ThemedText variant="subhead" tone="secondary">
                {movementCount != null
                  ? `This category has ${movementCount} ${
                      movementCount === 1 ? 'movement' : 'movements'
                    }. Archive it to keep the history, or move them to another category.`
                  : 'This category still has movements. Archive it to keep the history, or move them to another category.'}
              </ThemedText>
              <View style={styles.actions}>
                {!archived ? (
                  <Button
                    title="Archive instead"
                    variant="secondary"
                    loading={archiveCategory.isPending}
                    style={styles.actionButton}
                    onPress={() => {
                      removeCategory.reset?.();
                      archiveCategory.mutate({ id, archived: true });
                    }}
                  />
                ) : null}
                <Button
                  title="Move movements"
                  variant="secondary"
                  style={styles.actionButton}
                  onPress={() => {
                    removeCategory.reset?.();
                    push(`/categories/${id}/merge`);
                  }}
                />
              </View>
            </View>
          ) : null}

          <View style={styles.actions}>
            <Button
              title="Edit"
              variant="secondary"
              style={styles.actionButton}
              onPress={() => push(`/categories/${id}/edit`)}
            />
            <Button
              title={archived ? 'Restore' : 'Archive'}
              variant="secondary"
              loading={archiveCategory.isPending}
              style={styles.actionButton}
              onPress={() => archiveCategory.mutate({ id, archived: !archived })}
            />
          </View>

          <Button
            title="Move movements to another category"
            variant="secondary"
            onPress={() => push(`/categories/${id}/merge`)}
          />

          <Button
            title="Delete"
            variant="destructive"
            loading={removeCategory.isPending}
            onPress={onDelete}
          />

          <FormSection title="Subcategories">
            {subcategories.isLoading ? (
              <View style={styles.inline}>
                <Spinner size="small" />
              </View>
            ) : subcategories.isError ? (
              <View style={styles.inline}>
                <ThemedText variant="subhead">{errorMessage(subcategories.error)}</ThemedText>
                <Button
                  title="Retry"
                  variant="secondary"
                  size="sm"
                  onPress={() => void subcategories.refetch()}
                />
              </View>
            ) : subcategoryList.length === 0 ? (
              <ThemedText variant="subhead">No subcategories yet</ThemedText>
            ) : (
              subcategoryList.map((item, index) => {
                const effectiveIcon = item.icon ?? categoryData.icon;
                const effectiveColor = item.color ?? categoryData.color;

                return (
                  <ListRow
                    key={item.subcategoryId}
                    title={item.subcategoryName}
                    subtitle={
                      item.subcategoryDescription.length > 0
                        ? item.subcategoryDescription
                        : undefined
                    }
                    icon={
                      <CategoryIcon
                        icon={effectiveIcon}
                        color={effectiveColor}
                        size={18}
                        testID={`subcategory-icon-${item.subcategoryId}`}
                      />
                    }
                    iconBackground={categoryColorTint(effectiveColor, scheme)}
                    divider={index > 0}
                    chevron
                    onPress={() =>
                      push(`/categories/${id}/subcategories/${item.subcategoryId}/edit`)
                    }
                  />
                );
              })
            )}
          </FormSection>

          <Button
            title="Add subcategory"
            variant="secondary"
            onPress={() => push(`/categories/${id}/subcategories/new`)}
          />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: layout.sectionGap,
    paddingVertical: spacing.lg,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blocked: {
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  inline: {
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
});
