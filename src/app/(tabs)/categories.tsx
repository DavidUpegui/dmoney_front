import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { ErrorState } from '@/components/error-state';
import { Fab } from '@/components/fab';
import { Header } from '@/components/header';
import { CategoryIcon } from '@/components/category-icon';
import { ListGroup } from '@/components/list-group';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { Spinner } from '@/components/spinner';
import { TypeBadge } from '@/components/type-badge';
import { useCategories } from '@/lib/categories';
import { categoryColorTint } from '@/lib/category-colors';
import { useTheme } from '@/lib/theme';
import { layout, spacing } from '@/theme';
import type { Category } from '@/types';
import { errorMessage } from '@/utils/error-message';

export default function CategoriesScreen() {
  const { push } = useRouter();
  const categories = useCategories();
  const hasContent =
    !categories.isLoading && !categories.isError && (categories.data ?? []).length > 0;

  return (
    <Screen
      scroll
      header={
        <Header title="Categories" icon="grid" eyebrow="TRACKER" />
      }
      fab={
        hasContent ? (
          <Fab accessibilityLabel="New category" onPress={() => push('/categories/new')} />
        ) : undefined
      }
    >
      <View style={styles.container}>
        {categories.isLoading ? (
          <View style={styles.center}>
            <Spinner />
          </View>
        ) : categories.isError ? (
          <ErrorState
            message={errorMessage(categories.error)}
            onRetry={() => void categories.refetch()}
          />
        ) : (categories.data ?? []).length === 0 ? (
          <EmptyState
            message="No categories yet"
            actionLabel="Create category"
            onAction={() => push('/categories/new')}
          />
        ) : (
          <View style={styles.list}>
            <CategoryGroup
              title="Income"
              categories={(categories.data ?? []).filter((item) => item.type === 'INCOME')}
              onSelect={(id) => push(`/categories/${id}`)}
            />
            <CategoryGroup
              title="Outcome"
              categories={(categories.data ?? []).filter((item) => item.type === 'OUTCOME')}
              onSelect={(id) => push(`/categories/${id}`)}
            />
          </View>
        )}
      </View>
    </Screen>
  );
}

type CategoryGroupProps = {
  title: string;
  categories: Category[];
  onSelect: (id: string) => void;
};

function CategoryGroup({ title, categories, onSelect }: CategoryGroupProps) {
  const { scheme } = useTheme();

  if (categories.length === 0) {
    return null;
  }

  const ordered = [...categories].sort(
    (a, b) => Number(a.archivedAt != null) - Number(b.archivedAt != null),
  );

  return (
    <ListGroup title={title}>
      {ordered.map((category, index) => (
        <ListRow
          key={category.id}
          title={category.name}
          subtitle={
            [category.archivedAt != null ? 'Archived' : null, category.description]
              .filter((part) => part != null && part.length > 0)
              .join(' · ') || undefined
          }
          icon={
            <CategoryIcon
              icon={category.icon}
              color={category.color}
              size={18}
              testID={`category-icon-${category.id}`}
            />
          }
          iconBackground={categoryColorTint(category.color, scheme)}
          trailing={<TypeBadge type={category.type} />}
          divider={index > 0}
          chevron
          onPress={() => onSelect(category.id)}
        />
      ))}
    </ListGroup>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: spacing.lg,
    gap: layout.sectionGap,
  },
  list: {
    gap: layout.sectionGap,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
