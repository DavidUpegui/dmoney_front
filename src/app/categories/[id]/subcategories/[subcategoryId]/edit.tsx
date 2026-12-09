import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ErrorState } from '@/components/error-state';
import { Header } from '@/components/header';
import { IconButton } from '@/components/icon-button';
import { Screen } from '@/components/screen';
import { Spinner } from '@/components/spinner';
import { SubcategoryForm } from '@/components/subcategory-form';
import { ThemedText } from '@/components/themed-text';
import {
  useArchiveSubcategory,
  useCategory,
  useDeleteSubcategory,
  useEditSubcategory,
  useSubcategories,
} from '@/lib/categories';
import { confirmDestructive } from '@/lib/confirm';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function EditSubcategoryScreen() {
  const { id, subcategoryId } = useLocalSearchParams<{ id: string; subcategoryId: string }>();
  const { back, push } = useRouter();
  const category = useCategory(id);
  const subcategories = useSubcategories(id);
  const editSubcategory = useEditSubcategory();
  const deleteSubcategory = useDeleteSubcategory();
  const archiveSubcategory = useArchiveSubcategory();

  const subcategory = (subcategories.data ?? []).find(
    (item) => item.subcategoryId === subcategoryId,
  );

  const onDelete = () => {
    confirmDestructive({
      title: 'Delete subcategory',
      message: `Delete "${subcategory?.subcategoryName ?? 'this subcategory'}"?`,
      onConfirm: () =>
        deleteSubcategory.mutate(
          { categoryId: id, subcategoryId },
          { onSuccess: () => back() },
        ),
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Edit subcategory',
          headerShown: false,
        }}
      />
      <Screen
        scroll
        header={
          <Header
            title="Subcategory"
            eyebrowIcon="list"
            eyebrow="EDIT"
            leading={<IconButton name="back" accessibilityLabel="Back" onPress={back} />}
          />
        }
      >
        <View style={styles.container}>
          {subcategories.isLoading ? (
            <Spinner />
          ) : subcategories.isError || subcategory == null ? (
            <ErrorState
              message={
                subcategories.isError
                  ? errorMessage(subcategories.error)
                  : 'Subcategory not found'
              }
              onRetry={() => void subcategories.refetch()}
            />
          ) : (
            <View style={styles.form}>
              {subcategory.archivedAt != null ? (
                <ThemedText variant="caption" tone="secondary">
                  Archived — not available for new movements. Existing movements keep it in
                  their history.
                </ThemedText>
              ) : null}
              <SubcategoryForm
              defaultValues={{
                name: subcategory.subcategoryName,
                description: subcategory.subcategoryDescription,
                icon: subcategory.icon,
                color: subcategory.color,
              }}
              inheritedIcon={category.data?.icon ?? null}
              inheritedColor={category.data?.color ?? null}
              submitLabel="Save"
              submitting={editSubcategory.isPending}
              error={
                editSubcategory.error != null
                  ? errorMessage(editSubcategory.error)
                  : deleteSubcategory.error != null
                    ? errorMessage(deleteSubcategory.error, {
                        409: 'This subcategory still has movements',
                      })
                    : undefined
              }
              onDelete={onDelete}
              deleting={deleteSubcategory.isPending}
              onArchive={() =>
                archiveSubcategory.mutate({
                  categoryId: id,
                  subcategoryId,
                  archived: subcategory.archivedAt == null,
                })
              }
              archiving={archiveSubcategory.isPending}
              archiveLabel={subcategory.archivedAt == null ? 'Archive subcategory' : 'Restore subcategory'}
              onMerge={() =>
                push(`/categories/${id}/subcategories/${subcategoryId}/merge`)
              }
              onSubmit={(values) =>
                editSubcategory.mutate(
                  {
                    categoryId: id,
                    subcategoryId,
                    body: {
                      ...values,
                      icon: values.icon ?? '',
                      color: values.color ?? '',
                    },
                  },
                  { onSuccess: () => back() },
                )
              }
            />
            </View>
          )}
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.lg,
  },
  form: {
    gap: spacing.sm,
  },
});
