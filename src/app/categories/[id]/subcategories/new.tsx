import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Header } from '@/components/header';
import { IconButton } from '@/components/icon-button';
import { Screen } from '@/components/screen';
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
          headerShown: false,
        }}
      />
      <Screen
        scroll
        header={
          <Header
            title="Subcategory"
            eyebrowIcon="list"
            eyebrow="NEW"
            leading={<IconButton name="back" accessibilityLabel="Back" onPress={back} />}
          />
        }
      >
        <View style={styles.container}>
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
    paddingVertical: spacing.lg,
  },
});
