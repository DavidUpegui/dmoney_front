import { fireEvent, render } from '@testing-library/react-native';

import { ApiError } from '@/types';
import {
  useArchiveSubcategory,
  useCategory,
  useDeleteSubcategory,
  useEditSubcategory,
  useSubcategories,
} from '@/lib/categories';
import { confirmDestructive } from '@/lib/confirm';

import EditSubcategoryScreen from './edit';

const mockBack = jest.fn();
const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ id: '1', subcategoryId: 's1' }),
  useRouter: () => ({ back: mockBack, push: mockPush }),
  Stack: { Screen: () => null },
}));

jest.mock('@/lib/categories', () => ({
  useCategory: jest.fn(),
  useSubcategories: jest.fn(),
  useEditSubcategory: jest.fn(),
  useDeleteSubcategory: jest.fn(),
  useArchiveSubcategory: jest.fn(),
}));

jest.mock('@/lib/confirm', () => ({
  confirmDestructive: jest.fn(),
}));

const mockedUseCategory = useCategory as jest.Mock;
const mockedUseSubcategories = useSubcategories as jest.Mock;
const mockedUseEditSubcategory = useEditSubcategory as jest.Mock;
const mockedUseDeleteSubcategory = useDeleteSubcategory as jest.Mock;
const mockedUseArchiveSubcategory = useArchiveSubcategory as jest.Mock;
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
  mockedUseEditSubcategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
  mockedUseDeleteSubcategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
  mockedUseArchiveSubcategory.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
  mockedConfirm.mockImplementation(() => {});
});

describe('EditSubcategoryScreen', () => {
  it('fcat18_shows_the_movement_count_and_archives_from_the_blocked_state', async () => {
    const archiveMutate = jest.fn();
    mockedUseArchiveSubcategory.mockReturnValue({
      mutate: archiveMutate,
      isPending: false,
      error: null,
    });
    mockedUseDeleteSubcategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(
        409,
        'Conflict',
        'Subcategory is in use: it still has movements',
        undefined,
        { movementCount: 3, actions: ['archive', 'merge'] },
      ),
    });

    const view = await render(<EditSubcategoryScreen />);

    expect(view.getByText(/This subcategory has 3 movements/)).toBeTruthy();

    await fireEvent.press(view.getByRole('button', { name: 'Archive instead' }));

    expect(archiveMutate).toHaveBeenCalledWith({
      categoryId: '1',
      subcategoryId: 's1',
      archived: true,
    });
  });

  it('fcat18_opens_the_merge_screen_from_the_blocked_state', async () => {
    mockedUseDeleteSubcategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(
        409,
        'Conflict',
        'Subcategory is in use: it still has movements',
        undefined,
        { movementCount: 1, actions: ['archive', 'merge'] },
      ),
    });

    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Move movements' }));

    expect(mockPush).toHaveBeenCalledWith('/categories/1/subcategories/s1/merge');
  });

  it('fcat17_opens_the_merge_screen', async () => {
    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(
      view.getByRole('button', { name: 'Move movements to another subcategory' }),
    );

    expect(mockPush).toHaveBeenCalledWith('/categories/1/subcategories/s1/merge');
  });

  it('fcat15_archives_the_subcategory', async () => {
    const mutate = jest.fn();
    mockedUseArchiveSubcategory.mockReturnValue({ mutate, isPending: false, error: null });

    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Archive subcategory' }));

    expect(mutate).toHaveBeenCalledWith({
      categoryId: '1',
      subcategoryId: 's1',
      archived: true,
    });
  });

  it('fcat08_prefills_values', async () => {
    const view = await render(<EditSubcategoryScreen />);

    expect(view.getByDisplayValue('Vegetables')).toBeTruthy();
    expect(view.getByDisplayValue('Fresh produce')).toBeTruthy();
  });

  it('fcat08_saves_and_returns', async () => {
    const mutate = jest.fn(
      (_variables: unknown, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseEditSubcategory.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });

    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Save' }));

    expect(mutate).toHaveBeenCalledWith(
      {
        categoryId: '1',
        subcategoryId: 's1',
        body: { name: 'Vegetables', description: 'Fresh produce', icon: '', color: '' },
      },
      expect.anything(),
    );
    expect(mockBack).toHaveBeenCalled();
  });

  it('fcat13_inherits_the_category_appearance_by_default', async () => {
    const view = await render(<EditSubcategoryScreen />);

    expect(view.getByText('Inherit icon')).toBeTruthy();
    expect(view.getByText('Inherit color')).toBeTruthy();
  });

  it('fcat13_saves_its_own_icon_and_color', async () => {
    const mutate = jest.fn(
      (_variables: unknown, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseEditSubcategory.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });

    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(view.getByLabelText('Change icon'));
    await fireEvent.press(view.getByLabelText('Carrot icon'));
    await fireEvent.press(view.getByLabelText('Color Green'));
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));

    expect(mutate).toHaveBeenCalledWith(
      {
        categoryId: '1',
        subcategoryId: 's1',
        body: {
          name: 'Vegetables',
          description: 'Fresh produce',
          icon: 'carrot',
          color: 'green',
        },
      },
      expect.anything(),
    );
  });

  it('fcat08_shows_409_inline', async () => {
    mockedUseEditSubcategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(409, 'Conflict', 'A subcategory with that name already exists'),
    });

    const view = await render(<EditSubcategoryScreen />);

    expect(view.getByText('A subcategory with that name already exists')).toBeTruthy();
  });

  it('fcat09_asks_confirmation_before_deleting', async () => {
    const mutate = jest.fn();
    mockedUseDeleteSubcategory.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });

    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Delete subcategory' }));

    expect(mockedConfirm).toHaveBeenCalledTimes(1);
    expect(mutate).not.toHaveBeenCalled();
  });

  it('fcat09_deletes_after_confirmation', async () => {
    const mutate = jest.fn(
      (_variables: unknown, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseDeleteSubcategory.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });
    mockedConfirm.mockImplementation(
      ({ onConfirm }: { onConfirm: () => void }) => onConfirm(),
    );

    const view = await render(<EditSubcategoryScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Delete subcategory' }));

    expect(mutate).toHaveBeenCalledWith(
      { categoryId: '1', subcategoryId: 's1' },
      expect.anything(),
    );
    expect(mockBack).toHaveBeenCalled();
  });

  it('fcat09_shows_409_when_it_still_has_movements', async () => {
    mockedUseDeleteSubcategory.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(409, 'Conflict', 'Subcategory is in use: it still has movements'),
    });

    const view = await render(<EditSubcategoryScreen />);

    expect(view.getByText('Subcategory is in use: it still has movements')).toBeTruthy();
  });
});
