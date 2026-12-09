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
import { useCategories, useCategory, useMergeCategory, useSubcategories } from '@/lib/categories';
import { spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function MergeCategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { back, replace } = useRouter();
  const source = useCategory(id);
  const categories = useCategories();
  const mergeCategory = useMergeCategory();
  const [targetCategoryId, setTargetCategoryId] = useState('');
  const [targetSubcategoryId, setTargetSubcategoryId] = useState('');
  const [localError, setLocalError] = useState<string | undefined>();
  const targetSubcategories = useSubcategories(targetCategoryId);

  const sourceData = source.data;
  const targetCategories = (categories.data ?? [])
    .filter(
      (category) =>
        category.id !== id &&
        category.archivedAt == null &&
        (sourceData == null || category.type === sourceData.type),
    )
    .map((category) => ({ value: category.id, label: category.name }));
  const targetSubcategoryOptions = (targetSubcategories.data ?? [])
    .filter((subcategory) => subcategory.archivedAt == null)
    .map((subcategory) => ({
      value: subcategory.subcategoryId,
      label: subcategory.subcategoryName,
    }));

  const submit = () => {
    if (targetCategoryId.length === 0 || targetSubcategoryId.length === 0) {
      setLocalError('Pick a target category and subcategory.');
      return;
    }
    setLocalError(undefined);
    mergeCategory.mutate(
      {
        sourceId: id,
        body: { targetCategoryId, targetSubcategoryId },
      },
      { onSuccess: () => replace('/categories') },
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Merge category', headerShown: false }} />
      <Screen
        scroll={sourceData != null}
        header={
          <Header
            title="Merge category"
            eyebrowIcon="grid"
            eyebrow="MERGE"
            leading={<IconButton name="back" accessibilityLabel="Back" onPress={back} />}
          />
        }
      >
        <View style={styles.container}>
          {source.isLoading ? (
            <Spinner />
          ) : source.isError || sourceData == null ? (
            <ErrorState
              message={errorMessage(source.error)}
              onRetry={() => void source.refetch()}
            />
          ) : (
            <>
              <ThemedText variant="subhead" tone="secondary">
                Movements in {sourceData.name} will move to the selected subcategory. The
                category and its subcategories will be deleted. This cannot be undone.
              </ThemedText>

              {localError != null ? <FormBanner message={localError} /> : null}
              {mergeCategory.error != null ? (
                <FormBanner message={errorMessage(mergeCategory.error)} />
              ) : null}

              <FormSection title="Move to">
                <SelectField
                  label="Target category"
                  value={targetCategoryId.length > 0 ? targetCategoryId : null}
                  options={targetCategories}
                  onChange={(value) => {
                    setTargetCategoryId(value);
                    setTargetSubcategoryId('');
                  }}
                  placeholder={
                    targetCategories.length === 0
                      ? `No other ${sourceData.type.toLowerCase()} categories`
                      : 'Select a category'
                  }
                  emptyLabel="No categories"
                  disabled={categories.isLoading || targetCategories.length === 0}
                />
                <SelectField
                  label="Target subcategory"
                  value={targetSubcategoryId.length > 0 ? targetSubcategoryId : null}
                  options={targetSubcategoryOptions}
                  onChange={setTargetSubcategoryId}
                  placeholder={
                    targetCategoryId.length === 0
                      ? 'Pick a category first'
                      : targetSubcategoryOptions.length === 0
                        ? 'No subcategories'
                        : 'Select a subcategory'
                  }
                  emptyLabel="No subcategories"
                  disabled={
                    targetCategoryId.length === 0 ||
                    targetSubcategories.isLoading ||
                    targetSubcategoryOptions.length === 0
                  }
                />
              </FormSection>

              <Button
                title="Move movements and delete"
                variant="destructive"
                size="lg"
                loading={mergeCategory.isPending}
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
