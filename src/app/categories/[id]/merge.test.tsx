import { fireEvent, render } from '@testing-library/react-native';

import { useCategories, useCategory, useMergeCategory, useSubcategories } from '@/lib/categories';

import MergeCategoryScreen from './merge';

const mockReplace = jest.fn();
const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ id: 'old' }),
  useRouter: () => ({ replace: mockReplace, back: mockBack }),
  Stack: { Screen: () => null },
}));

jest.mock('@/lib/categories', () => ({
  useCategory: jest.fn(),
  useCategories: jest.fn(),
  useSubcategories: jest.fn(),
  useMergeCategory: jest.fn(),
}));

const mockedUseCategory = useCategory as jest.Mock;
const mockedUseCategories = useCategories as jest.Mock;
const mockedUseSubcategories = useSubcategories as jest.Mock;
const mockedUseMergeCategory = useMergeCategory as jest.Mock;

const source = {
  id: 'old',
  name: 'Old food',
  description: 'Old',
  type: 'OUTCOME',
  icon: null,
  color: null,
  archivedAt: null,
};

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseCategory.mockReturnValue({
    data: source,
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseCategories.mockReturnValue({
    data: [
      source,
      {
        id: 'new',
        name: 'New food',
        description: '',
        type: 'OUTCOME',
        icon: null,
        color: null,
        archivedAt: null,
      },
      {
        id: 'archived',
        name: 'Archived food',
        description: '',
        type: 'OUTCOME',
        icon: null,
        color: null,
        archivedAt: '2026-12-08T10:15:30Z',
      },
      {
        id: 'income',
        name: 'Salary',
        description: '',
        type: 'INCOME',
        icon: null,
        color: null,
        archivedAt: null,
      },
    ],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseSubcategories.mockReturnValue({
    data: [
      {
        categoryId: 'new',
        subcategoryId: 'sub',
        subcategoryName: 'Market',
        subcategoryDescription: '',
        icon: null,
        color: null,
        archivedAt: null,
      },
      {
        categoryId: 'new',
        subcategoryId: 'sub-archived',
        subcategoryName: 'Old market',
        subcategoryDescription: '',
        icon: null,
        color: null,
        archivedAt: '2026-12-08T10:15:30Z',
      },
    ],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseMergeCategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
});

describe('MergeCategoryScreen', () => {
  it('fcat16_merges_into_an_active_same_type_target', async () => {
    const mutate = jest.fn(
      (_variables: unknown, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseMergeCategory.mockReturnValue({ mutate, isPending: false, error: null });

    const view = await render(<MergeCategoryScreen />);

    await fireEvent.press(view.getByLabelText('Target category'));
    await fireEvent.press(view.getByLabelText('New food'));
    await fireEvent.press(view.getByLabelText('Target subcategory'));
    await fireEvent.press(view.getByLabelText('Market'));
    await fireEvent.press(view.getByRole('button', { name: 'Move movements and delete' }));

    expect(mutate).toHaveBeenCalledWith(
      {
        sourceId: 'old',
        body: { targetCategoryId: 'new', targetSubcategoryId: 'sub' },
      },
      expect.anything(),
    );
    expect(mockReplace).toHaveBeenCalledWith('/categories');
  });

  it('fcat16_excludes_different_type_and_archived_targets', async () => {
    const view = await render(<MergeCategoryScreen />);

    await fireEvent.press(view.getByLabelText('Target category'));

    expect(view.getByLabelText('New food')).toBeTruthy();
    expect(view.queryByLabelText('Archived food')).toBeNull();
    expect(view.queryByLabelText('Salary')).toBeNull();
  });

  it('fcat16_requires_a_target_subcategory', async () => {
    const mutate = jest.fn();
    mockedUseMergeCategory.mockReturnValue({ mutate, isPending: false, error: null });

    const view = await render(<MergeCategoryScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Move movements and delete' }));

    expect(view.getByText('Pick a target category and subcategory.')).toBeTruthy();
    expect(mutate).not.toHaveBeenCalled();
  });
});
