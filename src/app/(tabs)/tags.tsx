import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { ErrorState } from '@/components/error-state';
import { Fab } from '@/components/fab';
import { Header } from '@/components/header';
import { Icon } from '@/components/icon';
import { ListGroup } from '@/components/list-group';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { Spinner } from '@/components/spinner';
import { useTags } from '@/lib/tags';
import { layout, spacing } from '@/theme';
import { errorMessage } from '@/utils/error-message';

export default function TagsScreen() {
  const { push } = useRouter();
  const tags = useTags();
  const hasContent = !tags.isLoading && !tags.isError && (tags.data ?? []).length > 0;

  return (
    <Screen
      scroll
      header={
        <Header
          title="Tags"
          icon="tag"
          eyebrow="TRACKER"
          subtitle="Label movements for easier filtering."
        />
      }
      fab={
        hasContent ? (
          <Fab accessibilityLabel="New tag" onPress={() => push('/tags/new')} />
        ) : undefined
      }
    >
      <View style={styles.container}>
        {tags.isLoading ? (
          <View style={styles.center}>
            <Spinner />
          </View>
        ) : tags.isError ? (
          <ErrorState message={errorMessage(tags.error)} onRetry={() => void tags.refetch()} />
        ) : (tags.data ?? []).length === 0 ? (
          <EmptyState
            message="No tags yet"
            actionLabel="Create tag"
            onAction={() => push('/tags/new')}
          />
        ) : (
          <ListGroup>
            {(tags.data ?? []).map((tag, index) => (
              <ListRow
                key={tag.id}
                title={tag.name}
                subtitle={tag.description.length > 0 ? tag.description : undefined}
                icon={<Icon name="tag" size={18} tone="faint" />}
                divider={index > 0}
                chevron
                onPress={() => push(`/tags/${tag.id}/edit`)}
              />
            ))}
          </ListGroup>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: spacing.lg,
    gap: layout.sectionGap,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
