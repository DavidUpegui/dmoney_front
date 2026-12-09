import { fireEvent, render } from '@testing-library/react-native';

import { ApiError } from '@/types';
import {
  useArchiveCategory,
  useCategory,
  useDeleteCategory,
  useSubcategories,
} from '@/lib/categories';
import { confirmDestructive } from '@/lib/confirm';

import CategoryDetailScreen from './index';

const mockPush = jest.fn();
const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ id: '1' }),
  useRouter: () => ({ push: mockPush, back: mockBack }),
  Stack: { Screen: () => null },
}));

jest.mock('@/lib/categories', () => ({
  useCategory: jest.fn(),
  useSubcategories: jest.fn(),
  useDeleteCategory: jest.fn(),
  useArchiveCategory: jest.fn(),
}));

jest.mock('@/lib/confirm', () => ({
  confirmDestructive: jest.fn(),
}));

const mockedUseCategory = useCategory as jest.Mock;
const mockedUseSubcategories = useSubcategories as jest.Mock;
const mockedUseDeleteCategory = useDeleteCategory as jest.Mock;
const mockedUseArchiveCategory = useArchiveCategory as jest.Mock;
const mockedConfirm = confirmDestructive as jest.Mock;

const category = {
  id: '1',
  name: 'Food',
  description: 'Meals',
  type: 'OUTCOME',
  icon: 'utensils',
  color: 'amber',
};
const subcategory = {
  categoryId: '1',
  subcategoryId: 's1',
  subcategoryName: 'Vegetables',
  subcategoryDescription: 'Fresh produce',
  icon: null,
  color: null,
};

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseCategory.mockReturnValue({
    data: category,
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseSubcategories.mockReturnValue({
    data: [subcategory],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseDeleteCategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
  mockedUseArchiveCategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
  mockedConfirm.mockImplementation(() => {});
});

function tileBackground(
  view: Awaited<ReturnType<typeof render>>,
  testID: string,
): string | undefined {
  const tile = view.getByTestId(testID, { includeHiddenElements: true }).parent;
  const style = Array.isArray(tile?.props.style) ? tile.props.style : [tile?.props.style];

  return style.find((entry: { backgroundColor?: string } | undefined) => entry?.backgroundColor)
    ?.backgroundColor;
}

describe('CategoryDetailScreen', () => {
  it('fcat18_shows_the_movement_count_and_archives_from_the_blocked_state', async () => {
    const archiveMutate = jest.fn();
    mockedUseArchiveCategory.mockReturnValue({
      mutate: archiveMutate,
      isPending: false,
      error: null,
    });
    mockedUseDeleteCategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(
        409,
        'Conflict',
        'Category is in use: it still has movements',
        undefined,
        { movementCount: 4, actions: ['archive', 'merge'] },
      ),
    });

    const view = await render(<CategoryDetailScreen />);

    expect(view.getByText(/This category has 4 movements/)).toBeTruthy();

    await fireEvent.press(view.getByRole('button', { name: 'Archive instead' }));

    expect(archiveMutate).toHaveBeenCalledWith({ id: '1', archived: true });
  });

  it('fcat18_opens_the_merge_screen_from_the_blocked_state', async () => {
    mockedUseDeleteCategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(
        409,
        'Conflict',
        'Category is in use: it still has movements',
        undefined,
        { movementCount: 2, actions: ['archive', 'merge'] },
      ),
    });

    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Move movements' }));

    expect(mockPush).toHaveBeenCalledWith('/categories/1/merge');
  });

  it('fcat16_opens_the_merge_screen', async () => {
    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(
      view.getByRole('button', { name: 'Move movements to another category' }),
    );

    expect(mockPush).toHaveBeenCalledWith('/categories/1/merge');
  });

  it('fcat15_archives_the_category', async () => {
    const mutate = jest.fn();
    mockedUseArchiveCategory.mockReturnValue({ mutate, isPending: false, error: null });

    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Archive' }));

    expect(mutate).toHaveBeenCalledWith({ id: '1', archived: true });
  });

  it('fcat15_restores_and_marks_an_archived_category', async () => {
    const mutate = jest.fn();
    mockedUseArchiveCategory.mockReturnValue({ mutate, isPending: false, error: null });
    mockedUseCategory.mockReturnValue({
      data: { ...category, archivedAt: '2026-12-08T10:15:30Z' },
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    const view = await render(<CategoryDetailScreen />);

    expect(view.getByText(/Archived — not available for new movements/)).toBeTruthy();

    await fireEvent.press(view.getByRole('button', { name: 'Restore' }));

    expect(mutate).toHaveBeenCalledWith({ id: '1', archived: false });
  });

  it('fcat12_renders_the_category_icon_with_its_color', async () => {
    const view = await render(<CategoryDetailScreen />);

    expect(tileBackground(view, 'category-icon-1')).toBe('#B4530929');
  });

  it('fcat14_inherits_the_category_appearance', async () => {
    const view = await render(<CategoryDetailScreen />);

    expect(tileBackground(view, 'subcategory-icon-s1')).toBe('#B4530929');
  });

  it('fcat14_inherits_the_color_when_only_its_icon_is_set', async () => {
    mockedUseSubcategories.mockReturnValue({
      data: [{ ...subcategory, icon: 'carrot', color: null }],
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    const view = await render(<CategoryDetailScreen />);

    expect(tileBackground(view, 'subcategory-icon-s1')).toBe('#B4530929');
  });

  it('fcat14_uses_its_own_color_when_set', async () => {
    mockedUseSubcategories.mockReturnValue({
      data: [{ ...subcategory, icon: null, color: 'green' }],
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    const view = await render(<CategoryDetailScreen />);

    expect(tileBackground(view, 'subcategory-icon-s1')).toBe('#15803D29');
  });

  it('fcat06_shows_subcategories', async () => {
    const view = await render(<CategoryDetailScreen />);

    expect(view.getByText('Vegetables')).toBeTruthy();
    expect(view.getByText('Fresh produce')).toBeTruthy();
  });

  it('fcat06_shows_empty_subcategories', async () => {
    mockedUseSubcategories.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    const view = await render(<CategoryDetailScreen />);

    expect(view.getByText('No subcategories yet')).toBeTruthy();
  });

  it('fcat06_opens_a_subcategory_to_edit', async () => {
    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByLabelText('Vegetables'));

    expect(mockPush).toHaveBeenCalledWith('/categories/1/subcategories/s1/edit');
  });

  it('fcat07_opens_new_subcategory', async () => {
    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Add subcategory' }));

    expect(mockPush).toHaveBeenCalledWith('/categories/1/subcategories/new');
  });

  it('fcat04_opens_edit_category', async () => {
    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Edit' }));

    expect(mockPush).toHaveBeenCalledWith('/categories/1/edit');
  });

  it('fcat05_asks_confirmation_before_deleting', async () => {
    const mutate = jest.fn();
    mockedUseDeleteCategory.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });

    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Delete' }));

    expect(mockedConfirm).toHaveBeenCalledTimes(1);
    expect(mutate).not.toHaveBeenCalled();
  });

  it('fcat05_deletes_after_confirmation', async () => {
    const mutate = jest.fn(
      (_id: string, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseDeleteCategory.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });
    mockedConfirm.mockImplementation(
      ({ onConfirm }: { onConfirm: () => void }) => onConfirm(),
    );

    const view = await render(<CategoryDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Delete' }));

    expect(mutate).toHaveBeenCalledWith('1', expect.anything());
    expect(mockBack).toHaveBeenCalled();
  });

  it('fcat05_shows_409_when_it_still_has_movements', async () => {
    mockedUseDeleteCategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(409, 'Conflict', 'Category is in use: it still has movements'),
    });

    const view = await render(<CategoryDetailScreen />);

    expect(view.getByText('Category is in use: it still has movements')).toBeTruthy();
  });
});
