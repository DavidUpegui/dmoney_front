import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { ErrorState } from '@/components/error-state';
import { FormBanner } from '@/components/form-banner';
import { FormSection } from '@/components/form-section';
import { Header } from '@/components/header';
import { IconButton } from '@/components/icon-button';
import { Screen } from '@/components/screen';
import { SelectField } from '@/components/select-field';
import { Spinner } from '@/components/spinner';
import { ThemedText } from '@/components/themed-text';
import { useMergeSubcategory, useSubcategories } from '@/lib/categories';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function MergeSubcategoryScreen() {
  const { id, subcategoryId } = useLocalSearchParams<{ id: string; subcategoryId: string }>();
  const { back, replace } = useRouter();
  const subcategories = useSubcategories(id);
  const mergeSubcategory = useMergeSubcategory();
  const [targetSubcategoryId, setTargetSubcategoryId] = useState('');
  const [localError, setLocalError] = useState<string | undefined>();

  const source = (subcategories.data ?? []).find(
    (subcategory) => subcategory.subcategoryId === subcategoryId,
  );
  const targetOptions = (subcategories.data ?? [])
    .filter(
      (subcategory) =>
        subcategory.subcategoryId !== subcategoryId && subcategory.archivedAt == null,
    )
    .map((subcategory) => ({
      value: subcategory.subcategoryId,
      label: subcategory.subcategoryName,
    }));

  const submit = () => {
    if (targetSubcategoryId.length === 0) {
      setLocalError('Pick a target subcategory.');
      return;
    }
    setLocalError(undefined);
    mergeSubcategory.mutate(
      {
        categoryId: id,
        sourceSubcategoryId: subcategoryId,
        body: { targetSubcategoryId },
      },
      { onSuccess: () => replace(`/categories/${id}`) },
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Merge subcategory', headerShown: false }} />
      <Screen
        scroll={source != null}
        header={
          <Header
            title="Merge subcategory"
            eyebrowIcon="list"
            eyebrow="MERGE"
            leading={<IconButton name="back" accessibilityLabel="Back" onPress={back} />}
          />
        }
      >
        <View style={styles.container}>
          {subcategories.isLoading ? (
            <Spinner />
          ) : subcategories.isError || source == null ? (
            <ErrorState
              message={
                subcategories.isError
                  ? errorMessage(subcategories.error)
                  : 'Subcategory not found'
              }
              onRetry={() => void subcategories.refetch()}
            />
          ) : (
            <>
              <ThemedText variant="subhead" tone="secondary">
                Movements in {source.subcategoryName} will move to the selected subcategory.
                The subcategory will be deleted. This cannot be undone.
              </ThemedText>

              {localError != null ? <FormBanner message={localError} /> : null}
              {mergeSubcategory.error != null ? (
                <FormBanner message={errorMessage(mergeSubcategory.error)} />
              ) : null}

              <FormSection title="Move to">
                <SelectField
                  label="Target subcategory"
                  value={targetSubcategoryId.length > 0 ? targetSubcategoryId : null}
                  options={targetOptions}
                  onChange={setTargetSubcategoryId}
                  placeholder={
                    targetOptions.length === 0
                      ? 'No other subcategories'
                      : 'Select a subcategory'
                  }
                  emptyLabel="No subcategories"
                  disabled={targetOptions.length === 0}
                />
              </FormSection>

              <Button
                title="Move movements and delete"
                variant="destructive"
                size="lg"
                loading={mergeSubcategory.isPending}
                onPress={submit}
              />
            </>
          )}
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xl,
    paddingVertical: spacing.lg,
  },
});
