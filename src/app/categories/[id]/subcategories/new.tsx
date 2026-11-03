import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { FormSheetHeader } from '@/components/form-sheet-header';
import { FormSheetTopRule } from '@/components/form-sheet-top-rule';
import { SubcategoryForm } from '@/components/subcategory-form';
import { useCategory, useCreateSubcategory } from '@/lib/categories';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function NewSubcategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { back } = useRouter();
  const category = useCategory(id);
  const createSubcategory = useCreateSubcategory();

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New subcategory',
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
            eyebrow="NEW"
            title="Subcategory"
            icon="list"
            onClose={back}
          />
          <SubcategoryForm
            inheritedIcon={category.data?.icon ?? null}
            inheritedColor={category.data?.color ?? null}
            submitLabel="Create"
            submitting={createSubcategory.isPending}
            error={
              createSubcategory.error != null
                ? errorMessage(createSubcategory.error)
                : undefined
            }
            onSubmit={(values) =>
              createSubcategory.mutate(
                { categoryId: id, body: values },
                { onSuccess: () => back() },
              )
            }
          />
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
