import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { FormSheetHeader } from '@/components/form-sheet-header';
import { TagForm } from '@/components/tag-form';
import { useCreateTag } from '@/lib/tags';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function NewTagScreen() {
  const { back } = useRouter();
  const createTag = useCreateTag();
  const [atTop, setAtTop] = useState(true);

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New tag',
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
            title="Tag"
            icon="tag"
            onClose={back}
          />
          <TagForm
            submitLabel="Create"
            submitting={createTag.isPending}
            error={
              createTag.error != null
                ? errorMessage(createTag.error, {
                    409: 'A tag with that name already exists',
                  })
                : undefined
            }
            onSubmit={(values) => createTag.mutate(values, { onSuccess: () => back() })}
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
