import { fireEvent, render } from '@testing-library/react-native';

import { useMergeSubcategory, useSubcategories } from '@/lib/categories';

import MergeSubcategoryScreen from './merge';

const mockReplace = jest.fn();
const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ id: '1', subcategoryId: 'old' }),
  useRouter: () => ({ replace: mockReplace, back: mockBack }),
  Stack: { Screen: () => null },
}));

jest.mock('@/lib/categories', () => ({
  useSubcategories: jest.fn(),
  useMergeSubcategory: jest.fn(),
}));

const mockedUseSubcategories = useSubcategories as jest.Mock;
const mockedUseMergeSubcategory = useMergeSubcategory as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseSubcategories.mockReturnValue({
    data: [
      {
        categoryId: '1',
        subcategoryId: 'old',
        subcategoryName: 'Old groceries',
        subcategoryDescription: '',
        icon: null,
        color: null,
        archivedAt: null,
      },
      {
        categoryId: '1',
        subcategoryId: 'new',
        subcategoryName: 'Groceries',
        subcategoryDescription: '',
        icon: null,
        color: null,
        archivedAt: null,
      },
      {
        categoryId: '1',
        subcategoryId: 'archived',
        subcategoryName: 'Archived groceries',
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
  mockedUseMergeSubcategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
});

describe('MergeSubcategoryScreen', () => {
  it('fcat17_merges_into_an_active_target', async () => {
    const mutate = jest.fn(
      (_variables: unknown, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseMergeSubcategory.mockReturnValue({ mutate, isPending: false, error: null });

    const view = await render(<MergeSubcategoryScreen />);

    await fireEvent.press(view.getByLabelText('Target subcategory'));
    await fireEvent.press(view.getByLabelText('Groceries'));
    await fireEvent.press(view.getByRole('button', { name: 'Move movements and delete' }));

    expect(mutate).toHaveBeenCalledWith(
      {
        categoryId: '1',
        sourceSubcategoryId: 'old',
        body: { targetSubcategoryId: 'new' },
      },
      expect.anything(),
    );
    expect(mockReplace).toHaveBeenCalledWith('/categories/1');
  });

  it('fcat17_excludes_the_source_and_archived_targets', async () => {
    const view = await render(<MergeSubcategoryScreen />);

    await fireEvent.press(view.getByLabelText('Target subcategory'));

    expect(view.getByLabelText('Groceries')).toBeTruthy();
    expect(view.queryByLabelText('Old groceries')).toBeNull();
    expect(view.queryByLabelText('Archived groceries')).toBeNull();
  });
});
