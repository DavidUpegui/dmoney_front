import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { FormSheetHeader } from '@/components/form-sheet-header';
import { CategoryForm } from '@/components/category-form';
import { ErrorState } from '@/components/error-state';
import { Screen } from '@/components/screen';
import { Spinner } from '@/components/spinner';
import { useCategory, useEditCategory } from '@/lib/categories';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function EditCategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { back } = useRouter();
  const category = useCategory(id);
  const editCategory = useEditCategory();
  const [atTop, setAtTop] = useState(true);

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Edit category',
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.8],
          sheetGrabberVisible: true,
          gestureEnabled: atTop,
        }}
      />
      <Screen scroll onScrollTopChange={setAtTop}>
        <View style={styles.container}>
          <FormSheetHeader
            eyebrow="EDIT"
            title="Category"
            icon="grid"
            onClose={back}
          />
          {category.isLoading ? (
            <Spinner />
          ) : category.isError || category.data == null ? (
            <ErrorState
              message={errorMessage(category.error)}
              onRetry={() => void category.refetch()}
            />
          ) : (
            <CategoryForm
              defaultValues={{
                name: category.data.name,
                description: category.data.description,
                type: category.data.type,
                icon: category.data.icon,
                color: category.data.color,
              }}
              submitLabel="Save"
              submitting={editCategory.isPending}
              error={
                editCategory.error != null
                  ? errorMessage(editCategory.error, {
                      409: 'A category with that name already exists',
                    })
                  : undefined
              }
              onSubmit={(values) =>
                editCategory.mutate(
                  {
                    id,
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
