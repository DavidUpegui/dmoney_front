import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { FormSheetHeader } from '@/components/form-sheet-header';
import { MovementForm } from '@/components/movement-form';
import { Screen } from '@/components/screen';
import { useCreateMovement } from '@/lib/movements';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function NewMovementScreen() {
  const { back } = useRouter();
  const createMovement = useCreateMovement();
  const [atTop, setAtTop] = useState(true);

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New movement',
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.9],
          sheetGrabberVisible: true,
          gestureEnabled: atTop,
        }}
      />
      <Screen scroll onScrollTopChange={setAtTop}>
        <View style={styles.container}>
          <FormSheetHeader
            eyebrow="NEW"
            title="Movement"
            icon="movements"
            onClose={back}
          />
          <MovementForm
            submitLabel="Create"
            submitting={createMovement.isPending}
            error={createMovement.error != null ? errorMessage(createMovement.error) : undefined}
            onSubmit={(values) =>
              createMovement.mutate(values, { onSuccess: () => back() })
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
