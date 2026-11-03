import { Stack, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { CategoryForm } from '@/components/category-form';
import { Header } from '@/components/header';
import { IconButton } from '@/components/icon-button';
import { Screen } from '@/components/screen';
import { useCreateCategory } from '@/lib/categories';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function NewCategoryScreen() {
  const { back } = useRouter();
  const createCategory = useCreateCategory();

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New category',
          headerShown: false,
        }}
      />
      <Screen
        scroll
        header={
          <Header
            title="Category"
            eyebrowIcon="grid"
            eyebrow="NEW"
            leading={<IconButton name="back" accessibilityLabel="Back" onPress={back} />}
          />
        }
      >
        <View style={styles.container}>
          <CategoryForm
            submitLabel="Create"
            submitting={createCategory.isPending}
            error={
              createCategory.error != null
                ? errorMessage(createCategory.error, {
                    409: 'A category with that name already exists',
                  })
                : undefined
            }
            onSubmit={(values) =>
              createCategory.mutate(values, { onSuccess: () => back() })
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
