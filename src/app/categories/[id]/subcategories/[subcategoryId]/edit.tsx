import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ErrorState } from '@/components/error-state';
import { Screen } from '@/components/screen';
import { Spinner } from '@/components/spinner';
import { FormSheetHeader } from '@/components/form-sheet-header';
import { FormSheetTopRule } from '@/components/form-sheet-top-rule';
import { SubcategoryForm } from '@/components/subcategory-form';
import {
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
  const { back } = useRouter();
  const category = useCategory(id);
  const subcategories = useSubcategories(id);
  const editSubcategory = useEditSubcategory();
  const deleteSubcategory = useDeleteSubcategory();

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
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.7],
          sheetGrabberVisible: false,
          sheetCornerRadius: 10,
          sheetExpandsWhenScrolledToEdge: false,
          gestureEnabled: false,
        }}
      />
      <Screen scroll header={<FormSheetTopRule />}>
        <View style={styles.container}>
          <FormSheetHeader
            eyebrow="EDIT"
            title="Subcategory"
            icon="list"
            onClose={back}
          />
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
          )}
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 0,
    paddingBottom: spacing.lg,
  },
});
