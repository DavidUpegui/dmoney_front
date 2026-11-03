import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { FormSheetHeader } from '@/components/form-sheet-header';
import { SubcategoryForm } from '@/components/subcategory-form';
import { useCategory, useCreateSubcategory } from '@/lib/categories';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function NewSubcategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { back } = useRouter();
  const category = useCategory(id);
  const createSubcategory = useCreateSubcategory();
  const [atTop, setAtTop] = useState(true);

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New subcategory',
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.7],
          sheetGrabberVisible: true,
          gestureEnabled: atTop,
        }}
      />
      <Screen scroll onScrollTopChange={setAtTop}>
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
